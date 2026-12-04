# D9 #363: two orders of an x-gated hole and a genuine b-free hole

The U-only hole has exact support {a,u}; it really can be incomparable with b. When it follows the abux hole in the same exterior order, b-before-it is already forced word by word, not in the ambient poset. When it comes first, the first exterior stopper for b instead moves to the next hole, with genuinely new late b slots. These are distinct proofs, independently checked, preserving the two original comparisons and weights. No claim about other supports or the ledger.

## W540: #363 h2 exact 39→5, first {a,b,u,x}, second {a,u}

Author proof for one ordered stratum. The original bank [u<b]+[c<x] is strictly positive on every true E of this exact mask pair; no reverse, no other b-free support, no grading or count. The native continuation requires an exterior label to succeed a and at least one of b,u,v (W520 original guard). Therefore {a} is not a candidate here, but {a,u} is a genuine downward-closed marked support, realized below.

Inherited source binding: Fathi v22 verification/degree_nine/two_chain/length_two_certificates.json, SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83. Native #363 zero-based flag0, masks (0,0,1,1,2,5,13,77) on (a,b,u,v,c,x,p,q), reference 01235467 and literal [[1,1],[9,1]] for the two original unit hits.

### Actual b-free second hole, same-E only

Fix genuine E=(e,f,E') with h_c=2 and exact D_Q(e)={a,b,u,x}, D_Q(f)={a,u}. The second really misses both b and x and cannot have true predecessor e (which would imply both). The chosen E excludes f<e, so e,f are genuinely incomparable. Q+e+f is a true ideal. E' is empty or its first true label succeeds c, and therefore all four b,c,e,f occur before first E' if present.

Importantly, b<f holds as a literal comparison on every original linear extension with this E: b<e is an actual edge, and e is before f in the fixed outside word. The identity on complete labeled words is therefore an exact bijection between this E slice of P and this E slice of the transitive closure after adding b<f. The closure adds only consequences of a comparison each such word already respects, and the reverse implication is automatic because the augmented poset contains every old relation. No original word in this E is lost, duplicated or assigned a new weight. The augmented parent has D_Q(f)={a,b,u}: b is an original minimal label, not carrying any old ancestor into f. The augmentation is not used to declare any physical b<f in the original parent or any change in other exterior words. For example the genuine original fixture below admits the opposite-order word a,u,f,b,x,e,c,v,p,q,T, which would be lost by adding b<f if E were not fixed.

### Direct reconstruction on the unchanged original parent

Remove b,c,e,f while keeping the complete remaining word and exterior suffix. The k-mark block before first E' contains a,u,x since x<e and u<x, and 3≤k≤6. Their old ranks r=rank(u) and s=rank(x) satisfy r=2 or3, s>r, with v optional before e or even before first E'. The two original hole slots after i,j old marks satisfy exactly s≤i≤j≤k, maintaining e then f at a tie. The first e really waits for x. The actual f requirements a,u already hold by x's release and the prescribed later position of f. After inserting e/f, the true b,c slots are 0≤B≤C≤k+2, B≤i and b then c at a tie. This cutoff uses only the true b<e, not a hypothetical b<f. Thus the source words are recovered bijectively with the same domain as the W537 comparison profile, even though the original f is b-free. The hits are B≥r and C<s, with neither hole changing the old x or u rank.

For completeness put q=k−s, W=binom(q+2,2), T_z=z(k+3)−binom(z,2). Summing by the actual b slot yields
N−U=WT_r,
U=W(T_s−T_r)+3binom(q+4,4),
X=W binom(s+1,2).
Indeed for B<s there are W genuine (i,j) positions and k+3−B c sites per B. For B≥s the contribution summed over B is (k+3−B)binom(k−B+2,2), telescoping by the hockey-stick sum to the displayed last U term. For C<s, B≤C already gives B≤i, accounting for X. These raw counts are original labeled words.

Hence S_r=3(U+X)−2N obeys
S_r/W=(q+4)(q+3)/4+(s−3r)(s+q+3)+s(s+2)+3binom(r,2).
At r=2 this is increasing in s≥3 for fixed q; its value at s=3 is [(q−2)(q−3)+6]/4≥3/2 for integral q. When r=3, truly adjacent v,u after a can switch to u,v preserving the entire remaining tape, early set, s and E. They have only a as old predecessor and all old successors remain later. Both original cohorts have the same true (i,j,B,C) domain, while changing u's rank from 3 to 2 adds exactly W(k+1) u<b hits from B=2. No c<x count changes. This is proved by matching actual choices, not by assuming equal probabilities of reduced words. The original paired score has quotient
(S_2+S_3)/W=(q+4)(q+3)/2+4s²+(2q−5)s−15q−33.
It is increasing for s≥4, and with q≤2 the value at s=4 is (q²−7q+34)/2≥12. Each r=3 group pairs with a unique r=2 group by the adjacent swap; unused r=2 groups are already positive. This proves the stated strict whole-original-E sign.

### True b-free physical fixture

Use masks (0,0,1,1,2,5,13,77,39,5,1023) on (a,b,u,v,c,x,p,q,e,f,T). f's sole old support is a,u; in particular b∥f and x∥f. Width4 from {c,x,p,f} and chains (a,u,x,e),(v,p,q),(b,c,T),(f); maximum incomparability degree exactly 8. On the actual E=(e,f,T), original labeled words give (N,U,X)=(1119,539,312), raw +315 and 270 b-first. The actual v-first a,v,u,x,p,q cohort is (225,81,60), raw −27, and same-E a,u,v,x,p,q donor (225,123,60), raw +99. Their original sum is +72. The labelled b-free relation and optional opposite outside order are physical, not assumptions borrowed from 39→3 or from the augmented parent.

---

## W541: #363 h2 exact 5→39, b-free {a,u} first, {a,b,u,x} second

Author proof with strict original same-E positivity for this one direction. No reverse re-proof, other supports, grade, tally or publication.

Native binding inherited from W513: Fathi v22 verification/degree_nine/two_chain/length_two_certificates.json, SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83. Zero-based flag0 #363 on (a,b,u,v,c,x,p,q) has masks (0,0,1,1,2,5,13,77), reference 01235467, literal [[1,1],[9,1]], original unit hits [u<b] and [c<x]. Among the other old marked labels only c actually requires b; x needs a,u, and p,q need both u,v (q also needs p).

### Actual first free-b gap and actual second b stopper

Fix genuine E=(e,f,E') with h_c=2 and D_Q(e)={a,u}, D_Q(f)={a,b,u,x}. The first is genuinely b-free; f may genuinely require e or be incomparable with e. A true f<e is excluded by the realized E. As Q+e+f is an actual ideal, a possible true e predecessor of f is the only additional predecessor outside Q of the second hole. E' is empty or starts with a genuine c successor. Hence all b,c,e,f precede the first E' point if present, but no imaginary relation between c and later exterior points is needed.

Temporarily remove b,c,e,f preserving the entire remaining word, including E'. Let k count the old marks before first E' (all old marks if E' is empty). Since x<f and u<x, this old block contains a,u,x, so 3≤k≤6. Let r=rank_old(u)∈{2,3}, s=rank_old(x)≥r+1, v not assumed early. Restore e after i old marks and f after j old marks with exact r≤i≤j≤k, j≥s, and e before f at a tie. A true e<f adds no additional condition to this genuine chronology. Here only f waits for x; e may be before x but not before u.

Restore b,c in the true gaps after adding the holes, with 0≤B≤C≤k+2 and b then c if tied. The original exterior b stopper is now f: e genuinely misses b and f is the first E letter that actually requires b. As f's rank in the tape with both holes is j+2, the exact constraint is B≤j+1, not B≤i or B≤j. If c occurs earlier, its original constraint is already exactly B≤C with b then c on ties; no earlier fixed b cap is imposed. Other exterior letters are after f, and no retained old mark is an additional b successor. These rules reconstruct exactly the original completed words with their true weights.

### Pool over legal first-hole positions at one fixed f slot

Set M=k+3 and T_z=zM−binom(z,2). In each actual (i,j) cohort, N_ij=T_(j+2). Both holes are after u, and j≥s>r, so exactly T_r words per (i,j) fail the original u<b hit (those with B<r). The true x rank is d=s+[i<s], since f follows x. The original c<x hit allows C<d and all B≤C because d−1≤j<j+1. Thus X_ij=binom(d+1,2).

At a fixed actual j there are j−r+1 choices of i, of which exactly s−r have i<s. Group these true positions without changing j, the old tape or E. The exact original signed sum for this cohort is
S(j)=(j−r+1)F_j+3(s−r)(s+1),
where F_j=T_(j+2)−3T_r+3binom(s+1,2).
The extra term counts the genuine one-rank shift of x when e is earlier than x, all B/C sites included. The j factors are disjoint and exhaust the original hole choices. F_j is nondecreasing in j≤k; its lower value is
F_s=(s+2−3r)M+s²−1+3binom(r,2).

For r=2 and s=3, F_s=11−M≥2 using M≤9, and for r=2,s≥4 it is positive because s+2−3r≥0. For r=3 and s≥5, F_s=(s−7)M+s²+8≥15 (s≤6, M≤9). These cases give S(j)≥9 immediately from the positive correction and r<s. It remains r=3,s=4. If k≤5 then M≤8, so F_s=24−3M≥0. If k=6, j=4, the exact value is F_4=−3, but there are two actual i's, i=3 and 4, and S(4)=2(−3)+15=9. If k=6,j≥5 then F_j≥F_4+M−6=0, giving S(j)≥15. Thus each genuine j cohort is positive regardless of its true unequal weight; no u/v swap, second-slot shift or neighboring exterior order is needed.

### Nonvacuous physical controls, including the thin fixed j

Take original masks (0,0,1,1,2,5,13,77,5,F,1023) on (a,b,u,v,c,x,p,q,e,f,T), where F=39 for actual e∥f and F=295=256+39 for genuine e<f. In both, b∥e is true and b<f is true. Width4 from {c,x,p,e} and chains (a,u,x,f),(v,p,q),(b,c,T),(e), maximum degree exactly8. Direct original labeled enumeration on actual E=(e,f,T) yields in either parent (N,U,X)=(2546,1386,893), raw +1745, 540 b-first.

In the actual old tape a,v,u,x,p,q at k=6,r=3,s=4 and fixed j=4, genuine i=4 gives (39,15,10), raw −3 (e,f both after x), while i=3 gives (39,15,15), raw +12 (e before x, f still after x). Their +9 accounts for the exact thin stratum. Thus even this simple positive whole-E theorem cannot assert a separate sign at each first-hole slot. Both physical situations are actual posets; the only pooling was within a true fixed j and fixed exterior order.
