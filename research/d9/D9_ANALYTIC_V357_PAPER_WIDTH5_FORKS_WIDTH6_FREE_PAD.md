# V357: original-mass paper reductions beyond the two-successor bank

This increment proves three precisely scoped results. It changes neither the Fathi source-bank denominators nor the number of independent replacements in that bank. In the width-five results, symbolically evaluated integer coefficients are bounded uniformly across live exterior orders, rather than rechecking a sign table over all cutoff vectors.

| Scope | Mechanism | Result |
|---|---|---|
| Width 5, degree at most 9, actual lower side \\(x\\parallel y\\) then \\(z<w\\), no empty lower support and singleton split 3+1 | The three same-root true omission sets are disjoint in a hypothetical unbalanced parent; this forces a root orientation. Three symbolic real-opening chambers, with globally fixed comparison weights. | Balanced pair for arbitrary true upper side. |
| Width 5, degree at most 9, actual lower side \\(x\\parallel y\\) then \\(z\\), no singleton support and at most two empty supports | True twins in the zero case; same-slot binomial accounting in the positive cases, preserving actual integer masses. | Balanced pair for arbitrary true upper side. Does not include three or four empty supports. |
| Width 6, degree at most 9, a fixed jointly attainable true side-order block with five unit lower windows and upper caps 1,1,1,1,c, c=2 or 3 | Delete the single free mark C after trimming genuine forced extremes. The old labels have fixed mean rank 4; all c+7 true gaps are available in every old word. | Exact five-edge lower bound 2+4/(c+7), i.e. 22/9 and 12/5. This is a block theorem, not an all-parent result without compatible coverage of the other actual blocks. |

In the last row, all old-mark comparisons are fair by rank-reflection or genuine block exchange. The two edges incident to C cancel if C is interior; the whole score is 5/2 plus the difference of endpoint potentials. No conditional weights are changed. The physical controls and the symbolic coefficient reconstruction in replay.py are supplementary; they are not full cut-off sign scans.


---

# Width-five L4 nonempty 3+1, arbitrary true U: two fixed symbolic banks

Author proof, independently audited. True width-five degree≤9, actual lower fork (x||y)⊕(z<w), no empty support. Exactly B,C,D supported by x alone, E by y alone, and one shared marked F (necessarily full lower support, because w belongs to actual L). No restriction on true U, and no other singleton pattern claimed.

Assuming no original balanced pair, x-singletons' real omitted U ideals are pairwise disjoint, each size≤2 and at most one size≤1, by common true D near twins. Thus ≥4 distinct true U labels exist and each genuine U is above at least two x-children, hence x. All actual y successors except possibly E are after x. A word with y before x can swap them if E is not between; otherwise rotate y,E,x→x,y,E. Legal since x,y are minimal roots and all true successors of E are U and after x; inverse multiplicity at most two. Thus x<y≥1/3. Under no balance the strict majority order is transitive by the three-cycle hit-count bound; x first among the held six, and true y<E. Rename B,C,D once in their original majority order (not their insertion order). If y is before B in that reference use the two equal-weight backward directions C<B and D<B. Otherwise use only y<B, backwards from B<y. These two banks cover all ten labeled reference locations of y,E without any choice based on the outside fiber.

Fix the literal outside word R after deleting x,y,B,C,D,E. It contains exactly three actual ordinary labels (z,w,F), all above both roots, and all real U. Let p<q<r≤6 be positions of first three U, which exist. x cap1. The three x-children each have cap p,q,r, at least two cap p (their omitted sets are disjoint). E has cap p,q,r too. Actual y cap≤min(first ordinary,E cap). These genuine restrictions yield just three symbolic chambers, with x interval rank0 throughout:
- A: p≥2, hence y cap1. Consecutive true gap interval lengths (1,1+u,1+v,1+w), all child ranks in {1,2,3}, common first-U rank1, and u+v+w≤2.
- B: p=1,q≥3, so first ordinary rank2. Lengths (1,1,1+u,1+v), children ranks {0,2,3}, common first rank0, y rank 0 or1 bounded by E rank. u+v≤2.
- C: p=1,q=2, lengths (1,1,1,u), children ranks {0,1,3}, common first rank0, y rank 0,1,2 bounded by E rank. u≤3. If r>3, ordinary appears at 3 and bounds y; if r=3, E cap≤r also bounds y. The last interval may be empty, faithfully merging physical ranks2 and3.

Symbolic readout independent of a list of cutoff-tuple signs: use the 64 actual present-label masks M. Held requirements are precisely x<B,C,D and y<E. For each interval use the one-gap operator U that includes empty; sweep M in increasing order and append each eligible absent held label i, with its predecessors in M and cutoff admitting the interval. Carry raw (N,L) and append update (N,L+3N·h), where h is the number of bank directions whose second endpoint i arrives with first already in M. Starting at empty, read L−w_total N at full mask. For interval c+s use U^c Σ_{j=0}^6 C(s,j)(U−I)^j. Each nonempty-gap step adds a held label, so this gives the exact finite binomial coefficients in the literal gap counts. It preserves all permutations of tied-gap real labels.

There are 21/35/42 rank keys in A/B/C. The one-edge bank y<B has all coefficients nonnegative, with constants at least 588/120/120. The two-edge bank has constants ≥314/60/70 and the following negative terms. In A discard degree≥3 terms (identically zero at integer total budget2); the union envelope is 35v+46uv+18C(v,2)+44w+53uw+18vw+18C(w,2), bounded by 88+53+18=159 using u(v+w)≤1 and C(v,2)+vw+C(w,2)=C(v+w,2)≤1. In B the envelope 15u+10C(u,2)+20v+10uv+10C(v,2) is ≤50. In C all negative coefficients occur only when B has rank0 and one of C,D has rank3 (the other rank0). Omitting the symmetric repetition C↔D, the six full signed coefficients (constant, u, C(u,2)) by (E rank,y rank) are (70,−10,0), (88,−14,0), (90,−15,0), (106,−4,−8), (110,−5,−10), (112,−5,−12), respectively for (0,0),(1,0),(1,1),(3,0),(3,1),(3,2). The first three debts are at most 45, the others at most 51; constants all ≥70. Thus every actual R gives a strictly positive score using its globally fixed bank. Summing original integer counts contradicts that every selected backward probability was below 1/3. A small deadline diagnostic suggested the banks; the proof only requires the symbolic coefficient stock and these chamber inequalities, not a cutoff replay.

Actual nonvacuity control on fifteen labels: masks (0,0,3,7,1,1,1,2,15,495,1007,479,2527,383,8575), order x,y,z,w,B,C,D,E,F followed by three independent U two-chains. Width5 Δ9; B,C,E omit three distinct full pairs, D omits none, F has full true L. Original extension count241416. This is an original realization of the no-near-twin marked residue, not a claim it has no balanced pair. No external edits.


---

# Commit companion: actual coverage interface for L4 nonempty 3+1

This is the author's structural pre-audit companion to d9-w352-width5-L4-nonempty-31-arbitrary-upper-paper.md, not an independent sign grade. Discard the earlier proposed direction counter-control that had a genuine marked near-twin pair: it is outside the no-balance residue and provides no negative evidence about these banks. No model search or numerical replay is used here.

Original scope: chosen actual width-five A, Δ≤9, actual L=(x||y)⊕(z<w), exactly three A points x-only (B,C,D), one y-only (E), no empty support. The remaining A point F truly has all of L below it (actual membership of w in L requires a marked successor, and no singleton can be that successor). Every U label is an actual successor of some mark. No U may lie below a mark or a lower-side label. A singleton omits at most two true U labels. Under no balance, the three same-root omitted ideals are pairwise disjoint and at most one has size≤1: otherwise the common-predecessor near-twin criterion applies. Thus at least four actual U exist, and at most one x-child omits any one U, forcing x below every actual U. No hidden assumption of a common omitted ideal across roots or of true U being a chain.

x<y has original probability ≥1/3: for y<x, move x first by swapping roots unless E intervenes, in which case rotate y,E,x to x,y,E in those same literal slots. y is an original minimal root and its only actual successor possibly before old x is E; E's own actual predecessors consist of y alone and all its successors are after old x via U. Each resulting word identifies at most one inverse of each kind. Hence in a no-balance majority order x beats y and therefore E by transitivity, and actually precedes B,C,D. Rename the three x-children once, for this original P and its one global majority reference, by their order B,C,D in that reference. This is not an automorphism assumption and no rename occurs inside a fiber. The prescribed bank is C<B,D<B if y before B, and y<B otherwise. All selected pairs are genuine incomparables. The only actual held precedences in the counts remain x<B,C,D and y<E.

For fixed true outside word R, all three ordinary survivors z,w,F follow x and y, while every U follows x. Let p<q<r be the first three actual U ranks, existing by the omission guard. As exactly three other labels survive, r≤6. Each actual child deadline is p,q,or r, and at least two of B,C,D use p. The actual y deadline is at most its first genuine ordinary successor and at most E's deadline, since D(E)={y}. If p≥2, the word starts ordinary and y deadline is 1; the four interval lengths (1,1+u,1+v,1+w) represent exactly p,q,r, with total variation ≤2. If p=1,q≥3, the second actual label is ordinary, so y≤2; intervals (1,1,1+u,1+v) represent the actual upper ranks with u+v≤2. If p=1,q=2, then either r>3 and the third actual label is ordinary, or r=3 and E's actual cap already forces y≤3. Intervals (1,1,1,u) then have u≤3. The permitted y interval indices may form a harmless superdomain of actual cutoffs; at u=0 the zero gap interval duplicates the physical cutoff rather than offering a new actual slot. These three chambers exhaust the true scope.

A separate symbolic reconstruction independently verified these coefficient signs.


---

# L3 true bottom fork, no singleton, one or two genuine empty marks
Author proof, independently audited. Original P finite with Δ≤9 and chosen maximum A size5. True L is exactly x||y below true z (three points). No marked singleton lower support; thus every mark's genuine D is ∅,{x,y},or{x,y,z}. Actual U arbitrary shape and size, no completion. Scope covers zero/one/two actual empty marks, not three/four. Whole result paper (symbolic coefficients, never an original 184-cutoff enumeration as proof). Not a rerun of L4 or 3+1.

Shared mark at D2 has exactly one L hole; D3 none. Marked degree charges four peers, leaving ≤5 lower+upper holes. An empty mark can therefore omit **two** genuine U; multiple empty marks not automatically twins. If no empty mark, x,y below every other L/A and hence every U (each U has an A predecessor); true twins. For fixed residual true order of all labels except held roots and empty marks, call first ordinary the first L/A label in R (z or shared A). All ordinary labels await both roots. If k≥4 initial U occur before first ordinary, they are actually incomparable to every shared mark (no U can precede a marked point by the true order relation). For any D2 shared mark this entirely spends its four upper holes, so all D2 have the same exact U successor set and original twins. Each D3 has at most one further upper hole, so any two D3 mutually actual near twins. Thus at most two shared marks in a no-A-balance case; with one or two empty marks there are 4 or 3 shared marks, contradiction. Hence k≤3 in either scope.

## Exactly one empty mark a: original triple opening
Delete only x,y,a, all three actual minima and incomparable. Fix true R. If first R is ordinary then both roots have cutoff1. If first R is U but does not await a, it must have a genuine shared marked predecessor and thus awaits both roots; again x,y cutoff1. Otherwise it waits on a, which therefore has exactly gap0; x/y true gap counts≤4 by the initial-U bound. True majority no-balance reference on the triple is transitive; exchange x/y names once to take a<x<y, x<a<y, or x<y<a. Use fixed raw backward banks respectively H(x<a)+2H(y<x)≥N, H(a<x)+H(y<a)≥2N/3, 2H(y<x)+H(a<y)≥N. When both roots gap0, true symmetry gives y<x half and H(a<x)+H(y<a)=N, paying all. When a gap0 and roots short/long lengths b≤c≤4, exact count N=(b+1)(c+2), H(short<a)=c+2, H(long<a)=b+2, H(long<short)=(b+1)(b+2)/2 (partition by each root at gap0 or later; count both label orders at ties). Thus a beats either root ≥1/2, either root beats a ≥1/6, each root direction ≥1/4, proving the middle and last banks. First bank with x longer has y<x≥1/2; with x shorter its excess is b²+b+2−bc≥(b−1)(b−2)≥0. Summing actual R counts gives balance. This did not assume a before the whole U.

## Exactly two empty marks a,b: real omitted-set guard and four held labels
If their two original omitted sets intersect or both have size≤1, they are true near twins (common D=empty, each successor difference at most one). Otherwise omitted sets disjoint and one has size2, so at least two genuine U, and every U lies above at least one of a,b. Delete just x,y,a,b, whose held poset is completely free; R holds four actual ordinary labels (z plus three genuinely shared marks). Its first O limits root cutoffs; the first true U position p must be a cutoff of at least one empty, and both empty cutoffs belong to p,q,r (first/second/third actual U rank, with r genuine end+1 if only two U, as each can miss two). Here p<q<r≤7. No genuine root windows approximated by fixed relabeling: the four symbolic chambers below are supersets of the actual joint cuts over R, and every admitted same-gap label order counted distinctly.

|chamber|actual case|consecutive interval lengths|empty ranks / root ranks; min(empty ranks)|range|
|---|---|---|---|---|
|A|p≥2|(1,1+u,1+v,1+w)|{1,2,3}/{0};1|u+v+w≤3|
|B|p=1,q≥3|(1,1,1+u,1+v)|{0,2,3}/{0,1};0|u+v≤3|
|C|p=1,q=2, root lengths≤3|(1,1,1,u)|{0,1,3}/{0,1,2};0|u≤4|
|D|some root length4, requiring p=1,q=2,r=3|(1,1,1,1)|{0,1,2}/{0,1,2,3} with at least one root3;0|constant|
Indices are LAST permitted interval, zero-based. B has first ordinary second, C r=3+u (u=0 represents equal cutoff ranks), D uses real k≤3. A both roots cutoff1. No assumption a and b have same U successor set.

No balance gives transitive global majority reference (directed triangle cannot earn 3 per true word). Exchange x/y and a/b once in the proof to select x<y, a<b majority, yielding six references. These restrictions are only references, never actual held comparabilities. In held coordinate order x,y,a,b=0,1,2,3, bank coordinates (x,y),(x,a),(x,b),(y,a),(y,b),(a,b) are each used in its genuine BACKWARD direction to the fixed reference. Fixed original weights `{"2013":[9,8,0,0,3,0],"2031":[0,6,8,0,6,0],"2301":[4,0,7,0,0,9],"0123":[12,0,0,4,4,0],"0213":[0,8,0,6,6,0],"0231":[0,11,0,4,0,5]}`.

For each literal permutation of held labels, cut into consecutive actual same-gap blocks and assign blocks to allowed intervals weakly increasingly. A length L with m assigned blocks contributes C(L,m) distinct true gaps, and each permitted tie ordering is already a different literal permutation. Multiply by its signed coefficient 3 weighted backward hits−20 and sum; expand C(c+t,m)=Σ_j C(c,m−j)C(t,j). The resulting true signed polynomial has constant and negative envelopes below, regardless of actual rank key/ref:
|chamber|rank keys|min constant|absolute negative envelope|bound|
|---|---:|---:|---|---:|
|A|5|280|8 C(u,2)+16u(v+w)+v+w|62|
|B|20|240|10(u+v)|30|
|C|45|240|26u|104|
|D|35|248|none|0|
For A u+v+w≤3 gives C(u,2)≤3,u(v+w)≤2,v+w≤3, yielding ≤59 (use 62 permissively). All signs positive; every weight stays fixed across all R for the chosen global reference. Summing true integer masses contradicts all its selected backwards probabilities <1/3. This algebraic verification covers all actual joint openings without the auxiliary exploratory 184 cutoff scan.

Physical illustration of two non-near actual empty labels (not proof dependency): masks [0,0,3,0,0,3,7,7,87,119] on x,y,z,a,b,C,G,H,U0,U1, actual width5, degree [3,3,3,9,7,6,4,6,4,3]. Both true U are incomparable. Actual a misses both, b none (difference2), and original N4220, H(a<b)=1574. Thus no automatic near-twin collapse; other actual balance may exist. No extension of this note to ≥3 empty labels or singleton support unless proved separately.

Optional exact reproduction of binomial coefficient envelopes only (not original deadline sign rows):
```js
const E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],refs=["0123","0213","0231","2013","2031","2301"],weights=[[12,0,0,4,4,0],[0,8,0,6,6,0],[0,11,0,4,0,5],[9,8,0,0,3,0],[0,6,8,0,6,0],[4,0,7,0,0,9]];
const perm=s=>s.length?s.flatMap(i=>perm(s.filter(j=>j!==i)).map(p=>[i,...p])):[[]];const P=perm([0,1,2,3]);
const V=P.map(p=>refs.map((r,j)=>E.reduce((s,[a,b],k)=>s+weights[j][k]*(3*((p.indexOf(a)<p.indexOf(b))!==(r.indexOf(a)<r.indexOf(b)))-1),0)));
const bin=(n,k)=>{if(k>n||k<0)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n+1-i)/i;return z;};
function form(rank,L){let out=refs.map(()=>new Map());
for(let j=0;j<P.length;j++){const p=P[j],v=V[j];for(let m=0;m<8;m++){let b=[],e=4;for(let i=0;i<4;i++){e=Math.min(e,rank[p[i]]);if(i===3||(m>>i&1)){b.push(e);e=4;}}
function place(i,last,occ){if(i===b.length){function pol(k,ix,w){if(k===L.length){for(let f=0;f<refs.length;f++)out[f].set(ix,(out[f].get(ix)||0)+v[f]*w);return}let [d,t]=L[k];let z=occ[k]||0;if(t<0){let q=bin(d,z);if(q)pol(k+1,ix,w*q);return}for(let h=0;h<=z;h++){let a=bin(d,z-h);if(a)pol(k+1,ix+h*10**t,w*a);}}pol(0,0,1);return}
for(let k=last;k<=b[i];k++){occ[k]=(occ[k]||0)+1;place(i+1,k,occ);occ[k]--;}}place(0,0,[]);
}}
return out.map(f=>[...f].filter(([k,w])=>w).sort((x,y)=>x[0]-y[0]));}

let C={A:[],B:[],C:[],D:[]};function put(k,B,p,Y){for(let a of B)for(let b of B)if(Math.min(a,b)===p)for(let x of Y)for(let y of Y)if(k!=='D'||Math.max(x,y)===3)C[k].push([x,y,a,b]);}
put('A',[1,2,3],1,[0]);put('B',[0,2,3],0,[0,1]);put('C',[0,1,3],0,[0,1,2]);put('D',[0,1,2],0,[0,1,2,3]);
let L={A:[[1,-1],[1,0],[1,1],[1,2]],B:[[1,-1],[1,-1],[1,0],[1,1]],C:[[1,-1],[1,-1],[1,-1],[0,0]],D:[[1,-1],[1,-1],[1,-1],[1,-1]]};
for(let k in C){let T=C[k].map(r=>[r,form(r,L[k])]);text({k,n:T.length,by:refs.map((r,j)=>{let E={},m=Infinity;for(let [p,Q]of T){const f=Q[j];m=Math.min(m,f.find(([i,w])=>i===0)?.[1]??0);for(let[i,w]of f)if(w<0)E[i]=Math.max(E[i]||0,-w);}return[r,m,E]})});}
```

---

# Width six, five actual unit lower windows and positive upper caps (1,1,1,1,2)

**Paper theorem, independently audited.** In an actual jointly fixed L/U side-order block of a width-six \(\Delta\le9\) parent, four marked labels S have window type \((1,1)\), one named C has type \((1,2)\), and the unique ordinary A has actual lower0. Every fixed literal six-label reference has original five-edge backward sum at least **\(22/9=5/3+7/9\)**. This bound is the exact minimum in the block. No case table, Beta sum, chosen per-block witness, or nonoriginal weights are needed.

## 1. Strip only the forced prefix/suffix; the distinct cap2 becomes truly free

The true first upper \(y_0\) has an actual marked predecessor. The five special labels all miss \(y_0\), hence its predecessor must be the unique ordinary A, i.e. A has cap0. With real last L label X, \(X<A<y_0\) gives \(r=t=0\); all preceding lower labels lie below all marks after fixing the true side orders, hence below all uppers, forming a forced initial chain. Remove it bijectively. The cap2 of C guarantees \(y_0,y_1\) are genuine missed upper labels, not padding. Every marked label, and every retained lower/upper label before \(y_2\), precedes \(y_2\) if \(y_2\) exists; the ordered actual uppers from there are a forced final chain. Remove that final chain if present. No probability comparison among the retained labels changes in either removal.

The remaining actual block has the following literal relations:
- \(X<A<y_0<y_1\) is a chain.
- Each of the four S labels must precede \(y_1\) and is incomparable with X, A and \(y_0\), as well as with the other S labels.
- C is incomparable with **every** other retained label: it misses X by lower1, misses \(y_0,y_1\) by cap2, and is in the marked antichain with S and A.

There is no unaccounted bridge: all retained uppers already follow X through the actual cap0 ordinary. Thus deleting C gives an eight-label base with \(y_1\) forced last, and before it a three-chain \(X<A<y_0\) with four free S labels. There are \(7!/3!=840\) actual base words. Each has **all nine** gaps for C, including immediately after \(y_1\) within the stripped block (strictly before any forced suffix restored). This is a labelled bijection onto the actual extension words: original mass \(N=7560\), and the induced base law is uniform precisely because the gap count is constant. Deleting a mark with variable insertion capacity would not give that law in general.

## 2. Rank reflection gives exact original pair probabilities

Reverse the first seven letters of a base word and swap the literal X and \(y_0\) labels. This is an involution preserving the chain order and fixing the labels A and each S. It converts their ranks \(r\) to \(8-r\), so A and each named S have expected base rank 4. It also reverses A versus any S, giving each orientation probability \(1/2\). The S peers themselves are conditionally exchangeable, which gives half in both directions. The constant original C insertion multiplicity does not alter any of these base comparison probabilities.

For an old letter i of rank r (1-based), exactly r of the nine true insertion gaps put C before it. Consequently
\[
P(C<S)=P(C<A)=4/9.
\]
In particular the relative pair moments in the oriented inverse convention \(H_{ij}=\#\{j<i\}\) are \(H_{SC}=3360,\ H_{SA}=3780,\ H_{CA}=4200\), each over \(N=7560\). This is an exact instance of free-point insertion preserving old relationships: insert one genuinely isolated point into all \(n+1\) slots of every original n-letter base word, so its earlier comparison with old i is \(\mathbf E\,\mathrm{rank}(i)/(n+1)\). The uniform base law and rank formula require that actual constant-slot condition.

## 3. The three path placements close at once: exact zero triangle residue

For the original centered inverse \(\delta(i,j)=P(j<i)-1/2\), set \(g(S)=g(A)=0\) and \(g(C)=-1/18\). Every literal edge satisfies \(\delta(i,j)=g(j)-g(i)\) exactly. In particular the antisymmetric triangle residue with S,A,C vanishes; the relation is not merely a crude absolute-debt bound. Thus:
- when the two exceptional labels A,C are separated, only the actual endpoints can contribute;
- when adjacent inside, the interior S-to-S segment through them has centered sum exactly zero;
- when adjacency touches an endpoint, the correction is \(0\) or \(\pm1/18\), determined solely by whether C is an actual endpoint.

More uniformly, for any original literal reference \(z\), its path sum is exactly \(5/2+g(z_6)-g(z_1)\). Hence minimum \(5/2-1/18=22/9\), attained whenever C is last. Taking anchor types did not change any of the five equal weights or pick a new reference.

## 4. Actual physical parent and propagation boundary

Real width-six degree-9 original masks \((0,0,0,3,2,2,2,2,7,263,895,2047,4095)\), lower side \((0,1,2)\), S=3–6, C=7, A=8, upper side 9–12. Fix actual lower word \(0<1<2\) and its already ordered U chain. The block masks become \((0,1,3,3,3,3,3,3,7,263,895,2047,4095)\), and exact labelled recursion verifies \(N=7560\) and minimum original raw five-edge hits \(18480\) (e.g. \(3,4,5,6,8,7\)). Original parent has \(N=42510\) and \(P(3<4)=17888/42510\ne1/2\), so the conditional S symmetries genuinely need not be unrestricted original twins. The control is not used in the paper proof.

Average at the parent level only when all actual jointly attainable L/U side-order blocks are covered by compatible claims, using their actual extension-count masses and the same literal global reference. This is one actual five-active geometry, not a statement for every five-window profile or every parent.


---

# Width six, five actual unit lower windows and true upper caps (1,1,1,1,3)

**Paper theorem, independently audited.** Fix a genuine joint L/U side-order block of a width-six degree-9 parent. Four labelled specials S have actual window \((1,1)\), a fifth labelled special C has actual \((1,3)\), and the lone ordinary A has actual lower0. Then the original five equal-weight backward probabilities, in every fixed literal reference, sum to at least
\[
12/5=5/3+11/15.
\]
This is the exact fixed-block minimum. In this cap3 geometry there is no variable-gap obstruction: the cap3 label has exactly ten actual insertion positions per retained base word, not the nine of the separately proved cap2 geometry.

## 1. The actual insertion window

First actual upper \(y_0\) has a real marked predecessor and all five specials miss it, so \(A<y_0\). Since A has true lower0, \(X<A<y_0\) for the actual final lower X; thus all upper labels follow X in the block. Every earlier ordered L label is below all marks and therefore all U, so strip only this common forced initial chain. The true cap3 of C guarantees actual upper labels \(y_0,y_1,y_2\) all exist and are each incomparable with C. If an actual \(y_3\) exists, every marked label lies below it, and all retained lower and upper labels \(X,y_0,y_1,y_2\) precede it. Hence \(y_3\) and later U are a forced terminal chain, which can also be stripped. This argument covers the case where the true U ends at \(y_2\), without padding a fake gap.

The remaining ordered block consists of:
- \(X<A<y_0<y_1<y_2\);
- the four S mutually incomparable with each other and with \(X,A,y_0\), and each below \(y_1\) (so below \(y_2\));
- C incomparable with every other retained point, since it misses X and all three retained uppers and is a member of the marked antichain.

There is no further lower-upper constraint to impose after the actual bridge \(X<A<y_0\). Thus removing C gives a nine-letter base. Its first seven are a three-chain \(X<A<y_0\) plus the four free S, followed by two compulsory last positions \(y_1,y_2\). There are \(7!/3!=840\) base words. **Each** has exactly ten admissible C gaps, from the first gap through the gap after \(y_2\); the latter is genuinely before the forced original \(y_3\) if that letter exists. Conversely every true original block word is recovered by one such insertion of C plus the forced prefix/suffix. Therefore \(N=840(10)=8400\) and the induced base-word distribution is genuinely uniform, not assumed by dropping C.

## 2. Exact original pairs and zero path residual

The involution reversing the first seven positions and interchanging X and \(y_0\) preserves that base, fixes A and every named S, and takes their rank j to \(8-j\). Their expected ranks are therefore all exactly four. It reverses A versus any named S, giving probability half, and the S–S comparisons are half by literal permutation symmetry inside the block. Inserting the genuinely free C uniformly among ten original gaps before restoring the forced chains gives, conditional on a base letter being rank j, exactly j slots before that letter. Thus
\[
\Pr(C<A)=\Pr(C<S)=4/10=2/5.
\]
The corresponding original raw pair counts in the convention \(H_{ij}=\#(j<i)\) are \((H_{SC},H_{SA},H_{CA})=(3360,4200,5040)\) over 8400. This includes all original early placements; none are discarded or uniformly regrouped into phases.

Set \(g(A)=g(S)=0,\ g(C)=-1/10\). The actual centered inverse of each literal adjacency \(i\to j\) is exactly \(g(j)-g(i)\), so all triangle residuals vanish. Summing the five original adjacencies gives \(5/2+g(z_6)-g(z_1)\) for the actual fixed reference \(z\), and the exact minimum is \(5/2-1/10=12/5\), attained at any \(z\) with C last. This is a statement about the same literal unit-weight path, not a choice of new reference after conditioning.

## 3. Genuine width-six degree-9 physical check

Use predecessor masks \((0,0,0,3,2,2,2,3,7,263,895,1919,4095)\); lower labels \(0,1,2\), S labels 3–6, C=7, A=8, and upper labels 9–12. Condition on the actual L word \(0<1<2\) and the already ordered U chain. The induced masks are \((0,1,3,3,3,3,3,3,7,263,895,1919,4095)\). The original P and fixed block both have width6 and max incomparable degree9. This fixed block has \(N=8400\), minimum raw five-hit \(20160\) (e.g. reference \(3,4,5,6,8,7\)), and the exact stated pair counts by a separate ideal recursion. In original P, \(P(3<4)=17896/41004\ne1/2\), so fixing the true side order is essential for the displayed exchangeability. These physical checks are not premises of the proof.

To propagate to a whole parent, apply compatible original-weight bounds to every actual jointly attainable side-order block using the **same literal global reference** and their original joint masses; one fitting block alone does not conclude the original parent. Only the stated five-active cap geometry is reviewed.


---

# Independent paper PASS, five lower1, four cap1 and one cap3; unified with cap2
Checked d9-w352-width6-five-lower-active-11111-upper11113-paper.md. The same true-slot proof unifies the previously audited cap2 cell and this cap3 cell, c∈{2,3}. In the true fixed side-order block of width6 Δ≤9, all specials miss true first y0, so the unique ordinary A is its actual marked predecessor and X<A<y0. Earlier lower labels are genuinely before all retained marks and U and form a forced prefix. The distinguished C misses X and the first c genuine U and is incomparable with every other mark. Any true U at y_c or after lies above all marks and all earlier lower/upper labels, so strip exactly that genuine forced terminal chain if it exists. No dummy upper needed, no claim that an actual first missed upper can be padded.

In the stripped actual block C is wholly free. Delete only C: the first seven letters are the real chain X<A<y0 shuffled with four named free cap1 specials, followed by exactly c−1 compelled final true labels y1,...,y_{c−1}. There are exactly 840 base words and each has the same c+7 actual insertion gaps for C, including after the final retained y label but before any restored y_c (or true parent end). Constant multiplicity recovers the original uniform law on base words; no general uniform-deletion assumption. Reflect the first seven positions and exchange literal X,y0 to preserve the actual three-chain and fix A and each S. Their mean rank is truly 4, while S/A comparisons are exactly fair by the same reflection, and S/S by block exchangeability. Thus C precedes each other marked label with probability 4/(c+7); exact centered five-edge path potential g(C)=4/(c+7)−1/2, other values zero. Minimum exact score 2+4/(c+7), attained when C is last, gives 22/9 for c2 and 12/5 for c3, with counts 7560 and 8400 respectively. This uses the same original fixed literal reference and entire five unit edges. Cap2 dedicated audit d9-w355-width6-five-unit-active-11111-upper11112-independent.md.

Cap3 literal physical original+conditioned control independently replayed with unrestricted full 13-label subset DP: [{"p":[0,0,0,3,2,2,2,3,7,263,895,1919,4095],"N":41004,"H34":17896,"HSC":15960,"HSA":23808,"HCA":27564,"T":94808,"wd":6,"delta":9},{"p":[0,1,3,3,3,3,3,3,7,263,895,1919,4095],"N":8400,"H34":4200,"HSC":3360,"HSA":4200,"HCA":5040,"T":20160,"wd":6,"delta":9}]. It verifies original width6 Δ9 and N41004, H(3<4)=17896 non-half; in the true conditioned block N8400, (H_SC,H_SA,H_CA)=(3360,4200,5040), min raw20160. Control not needed for proof. No assertion about unrestricted original twins, non-covered cap patterns, or full original parent without genuine all-block compatible bounds and common literal reference. No other cap or D9 certificate rows audited.

## Reproduction of selected coefficient and physical checks

```python
from collections import defaultdict
from functools import lru_cache
from itertools import combinations_with_replacement, permutations, product
from math import comb
def ch(n,k): return comb(n,k) if 0<=k<=n else 0
O=[w for w in permutations(range(6)) if all(w.index(0)<w.index(i) for i in (2,3,4)) and w.index(1)<w.index(5)]
G=list(combinations_with_replacement(range(4),6))
def polys(base,ax,cap):
    d=defaultdict(lambda:[0,0])
    for w in O:
        inds=list(map(w.index,range(6)))
        v=[3*(inds[1]<inds[2])-1,3*((inds[3]<inds[2])+(inds[4]<inds[2]))-2]
        for g in G:
            if not all(z<=cap[i] for i,z in zip(w,g)):continue
            L=[g.count(j) for j in range(4)]
            for e in product(*(range(L[j]+1) for j in ax)):
                exp=dict(zip(ax,e)); s=1
                for j,l in enumerate(L):
                    if l:s*=ch(base[j]+l-1,l-exp.get(j,0))
                d[e][0]+=s*v[0];d[e][1]+=s*v[1]
    return d
for base,ax,child,yr,lim,expected in [
    ((1,1,1,1),(1,2,3),(1,2,3),(0,),2,(21,588,314)),
    ((1,1,1,1),(2,3),(0,2,3),(0,1),2,(35,120,60)),
    ((1,1,1,0),(3,),(0,1,3),(0,1,2),3,(42,120,70))]:
    a=[];b=[]; neg=defaultdict(int)
    for B,C,D,E in product(child,repeat=4):
        if (B,C,D).count(child[0])<2:continue
        for y in yr:
            if y>E:continue
            t=polys(base,ax,(0,y,B,C,D,E));k=(0,)*len(ax)
            assert all(v[0]>=0 for v in t.values())
            a.append(t[k][0]);b.append(t[k][1])
            for e,v in t.items():
                if v[1]<0 and sum(e)<=lim:neg[e]=max(neg[e],-v[1])
    actual=len(a),min(a),min(b)
    assert actual==expected,(actual,expected)
    print(actual,sorted(neg.items()))
def counts(p,i,j):
    m=(1<<len(p))-1
    @lru_cache(None)
    def rec(s):
        if s==m:return (1,0)
        tot=hit=0
        for k,pred in enumerate(p):
            z=1<<k
            if not (z&s) and pred&s==pred:
                t,h=rec(s|z);tot+=t;hit+=h+(t if k==j and s&(1<<i) else 0)
        return tot,hit
    return rec(0)
assert counts([0,0,3,7,1,1,1,2,15,495,1007,479,2527,383,8575],4,5)[0]==241416
for masks,N in [([0,1,0,0,0,0,0,3,191],7560),([0,1,0,0,0,0,0,3,191,447],8400)]:
    assert all(counts(masks,6,i)==(N,3360) for i in range(1,6))
    assert all(counts(masks,1,i)==(N,N//2) for i in range(2,6))
print("Original physical controls and width-six probabilities verified.")
```
