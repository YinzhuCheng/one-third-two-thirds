# D9 private chain #363: three ordered two-hole proofs

Assume the original #363 marked-ideal and structural guards from the single-hole proof. Supports below are exact marked predecessor sets of the first and second actual holes in the fixed exterior order. Keep the two original unit comparisons, the original weights on words, and the actual first stopper for b. The three independent reviews confirmed the results below. Only these ordered strata are asserted; the whole two-hole class and the ledger are unchanged.

The mechanism depends on **which hole must wait for x**. If it is the first, both hole cuts are already after x, so the same real adjacent swap pays the first comparison; an added u requirement on the second hole is redundant in this fixed exterior order, not in the ambient poset. If only the second waits for x, extra words with the first hole before x survive. They are counted with their own weights.

## W535: #363 h2 exact {a,b,u,x} followed by exact {a,b}

Independently checked proof Original unit bank [u<b]+[c<x] is strictly positive for every true exterior order in this exact mask39→mask3 scope. No other h2 support, one-hole transfer, native tally or grade.

Inherited original source binding: Fathi v22 verification/degree_nine/two_chain/length_two_certificates.json, SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83. Zero-based #363 flag0, original masks (0,0,1,1,2,5,13,77) on (a,b,u,v,c,x,p,q), reference 01235467, entries [[1,1],[9,1]]. Thus x truly requires a,u, both roofs require a,u,v, q additionally p, and only c among the old retained nonminimal marks requires b.

### The actual x cutoff fixes the same window on both sides of the swap

Fix genuine E=(e,f,E') with h_c=2, D_Q(e)={a,b,u,x}, D_Q(f)={a,b}. A true e<f would force u,x below f and violate its exact old support. The specified E excludes f<e. The holes are genuinely incomparable; no new edge is added. The first E' point, if present, is a true c successor, so b,c,e,f precede that point. The mark-plus-hole set is a true ideal.

Remove b,c,e,f while preserving the rest of the word and the complete E'. Let k be the number of original old marks in the early block, before first E', or all old marks if E' is empty. Because x<e and u<x, the early block contains a,u,x, so 3≤k≤6. Let r=rank_old(u), s=rank_old(x). Every old mark other than a in the reduced word is above a; before u only v can appear. Thus r=2 or3 and s≥r+1. v is not assumed to be before e or even early.

Restore e after i and f after j old marks, with exact s≤i≤j≤k and e before f when tied. The first e requires x and hence already needs u, so s (not r) is the controlling genuine lower cutoff. The actual b,c slots after adding the holes obey 0≤B≤C≤k+2 and B≤i, with b then c at a tie. This is the true first b stop, making b<f automatic because e precedes f in the given chronology. The first hit u<b occurs iff B≥r; the other hit c<x occurs iff C<s because both holes come after x. Every counted choice restores a complete original word with its actual weight.

### One scalar factor per retained word and per genuine pair

Set q=k−s, W=binom(q+2,2), and T_j=j(k+3)−binom(j,2), temporarily using j as the subscript of this stand-alone function. There are W distinct true i,j choices. For each B<r there are W hole placements and k+3−B c placements, so N−U=WT_r. For the U hit, the slots r≤B<s contribute W(T_s−T_r). For B≥s, the number of actual e/f choices is binom(k−B+2,2), so their contribution summed over B is
sum_(B=s)^k (k+3−B)binom(k−B+2,2)=3binom(q+4,4).
Here the equality uses (n+3)binom(n+2,2)=3binom(n+3,3) and the hockey-stick identity. Finally C<s always implies B≤C<i, so X=W binom(s+1,2), independent of r. All three computations count original slots.

After substitution, the original grouped score S_r=3(U+X)−2N has the factor
S_r/W=(q+4)(q+3)/4+(s−3r)(s+q+3)+s(s+2)+3binom(r,2).
For r=2 and fixed q, the s-dependent part is 2s²+(q−1)s−6q−15, increasing for s≥3,q≥0. At s=3 the entire quotient is (q²−5q+12)/4=[(q−2)(q−3)+6]/4, at least 3/2 for integral q. This gives strict positivity for every unpaired u-first old word.

If r=3 the old word starts a,v,u. Swap the adjacent incomparable v,u, leaving all other letters, the precise early set, the entire suffix and actual E fixed. In the reduced word both need a and all old successors remain later. More strongly, the actual x rank s is unchanged, both holes wait until s, and b/c keep exactly the same slot domain. Thus the two true restored cohorts have the same N and same X, and the donor gains exactly W(k+1) first hits: for each actual i,j the one extra b gap B=2 admits k+1 c placements. This is a genuine comparison change with no loss or equalization of weights. The unique inverse switch prevents repeated use; all debt is covered solely within this pair.

The paired factor in original weights is
(S_2+S_3)/W=(q+4)(q+3)/2+4s²+(2q−5)s−15q−33.
For fixed q≥0 it increases in s≥4. Here q≤2 since k≤6 and s≥4. At s=4 the factor is (q²−7q+34)/2≥12 on 0≤q≤2. Thus each pair leaves at least 12W>0, and each unpaired old word stays positive. This proves the whole true E assertion by original word decomposition. It is neither a scan over cutoffs nor a claim that each v-first word is nonnegative.

### Physical thin control

On (a,b,u,v,c,x,p,q,e,f,T) take masks (0,0,1,1,2,5,13,77,39,3,1023). e,f are genuinely incomparable, e waits for x but not v, and f waits only for a,b. The actual width is 4: for example antichain {c,x,p,f}, and chain cover (a,u,x,e),(v,p,q),(b,c,T),(f). Maximum incomparability degree is exactly 8. Original labeled traversal on actual E=(e,f,T) gives (N,U,X)=(1119,539,312), raw +315 and 270 b-first words. Its old a,v,u,x,p,q group is (225,81,60), raw −27. The old a,u,v,x,p,q group in the same E has (225,123,60), raw +99. The s=4,k=6 cohort has W=6 and total +72=12W; the donor gains exactly 42 first hits while N and X remain unchanged. In this same E the legal old word a,u,x,v,p,q also verifies the genuinely optional v-at-e release, since e can follow x before v. No inference about another h2 support is made from the fixture.

---

## W536: #363 h2 mask3→39, exact {a,b} then {a,b,u,x}

Independently checked proof The original two-hit bank is strictly positive in each genuine exterior order in this one exact ordered stratum. This is not the W535 first-x-cut direction. No other h2 support, native proof grade or tally.

Original source binding, inherited from W513: Fathi v22 verification/degree_nine/two_chain/length_two_certificates.json, SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83, zero-based #363 flag0. On (a,b,u,v,c,x,p,q), masks (0,0,1,1,2,5,13,77), reference 01235467, literal [[1,1],[9,1]], giving original unit hits [u<b]+[c<x]. x needs a,u; p,q need a,u,v; q needs p; c alone among the other old retained marks needs b.

### Authentic second x cut with the first b stop

Fix actual E=(e,f,E') with h_c=2 and exact marked lower sets D_Q(e)={a,b}, D_Q(f)={a,b,u,x}. A genuine e<f is allowed but not presumed. The true ideal Q+e+f retains both holes. If E' is nonempty, its first actual point succeeds c, so b,c,e,f occur before it. Keep the entire remaining word after temporarily deleting those four labels. The old early block has k marks (all old marks if E' is empty), and contains a,u,x by x<f and u<x, so 3≤k≤6. Write r=rank_old(u)∈{2,3} and s=rank_old(x)>r. Here v can be late.

Restore e/f after i/j old marks. The exact constraints are 1≤i≤j≤k and j≥s (same gap keeps e first). The true x requirement belongs only to f, so there is no i≥s. In these original slots e may be before x. The actual b,c gap indices then satisfy 0≤B≤C≤k+2 and B≤i, with b then c at a tie. This is the real upper b stop from the first hole; b<f also holds in the original P, automatically in this fixed E once b<e. If f actually needs e that condition is already retained by chronology. No incidence of the original parent is modified. In particular this is the same counting menu as b-free second abux-minus-b when the chronology makes b<f redundant, even though the actual parent in this theorem can have e<f.

The actual u<b event is B≥r: for i<r it is impossible since B≤i, and for i≥r both holes are after u. The actual x rank is s+[i<s] because j≥s. Write q=k−s, H=q+1, W=binom(q+2,2), M=k+3 and T_j=jM−binom(j,2).

### Exact original sum by b slot, including the whole pre-x strip

For B≥s, the weight of the remaining holes and c gaps is (k+3−B)binom(k−B+2,2). Its total is L=3binom(q+4,4) by the hockey-stick identity. For B<s, the number of (i,j) choices is W+H[s−max(1,B)]: the first summand is the i≥s triangle, and the second is the actual 1≤i<s strip, i≥B, each with exactly H second-hole positions j≥s. Multiplication by M−B always counts the actual c choices. Define
G_s=M[binom(s+1,2)−1]−binom(s+1,3),
J_r=M[1+binom(r,2)]−r(r−1)(2r−1)/6.
These are obtained by summing (M−B)(s−B) on 0≤B<s, subtracting M for the B=0 correction, or by summing (M−B)max(1,B) on 0≤B<r, respectively. Hence
N=L+WT_s+HG_s,
D:=N−U=WT_r+H(sT_r−J_r).
The c<x hit on the triangle gives W binom(s+1,2). On the strip i=1,…,s−1, x has rank s+1; its hit count per j is binom(s+2,2)−binom(s+1−i,2), since the actual b choices are min(i,C)+1 at actual C<s+1. Therefore with Y_s=(s−1)binom(s+2,2)−binom(s+1,3),
X=W binom(s+1,2)+H Y_s.
This counts the true c slots, including the effects of the first hole before x. The original grouped raw is S=N+3X−3D.

### Three legal early arrangements, and a separate positive late rank

When k=3 the old early word is a,u,x, giving (N,U,X)=(44,11,22) and S=11. Otherwise v is in the early block (any roof requires v). If x is before both roofs, the first four old points are one of a,u,x,v; a,u,v,x; a,v,u,x. All three are legal together for each fixed continuation: the only order among u,v,x is u<x, all later marks keep their order, and after removing b,c,e,f all retained external constraints occur only in the unchanged suffix. Each original cohort has its own genuine (i,j,B,C) domain and original number of extensions. The three-way grouping is disjoint by literal remaining word and early set.

For those three arrangements substitute (r,s)=(2,3),(2,4),(3,4) in the displayed exact formulas. With m=k−4 and binomial basis (1,m,binom(m,2),binom(m,3),binom(m,4)), their original raw vectors are respectively
(8,−17,−11,6,3), (57,55,1,6,3), (12,−26,−44,−3,3).
The sum has vector (77,12,−54,9,9), so the cohort has score ≥77−15m≥47, using binom(m,2)≤m/2 for 0≤m≤2. Both debts are paid by one entire actual donor cohort; it is not used again.

If a roof is before x, s≥5, so q≤1. At fixed k,s only U depends on r and it decreases with r. It suffices to bound r=3, which gives the lower signed count under the same slot domain. In S=L+WP+HR, the previous expressions give
P=2s²+(q−4)s−9q−18,
R=(4/3)s³+(q−8)s²/2−(51q+38)s/6+11q+15.
For s=5+d, d≥0, these become
P=12−4q+(16+q)d+2d²,
R=50−19q+(161/3−7q/2)d+(16+q/2)d²+(4/3)d³.
Both are strictly positive throughout 0≤q≤1,d≥0. Thus these old words are individually positive without spending any three-way donor. The actual early and later cases exhaust retained words and prove strict whole-E positivity without a cutoff scan.

### Physical two-debt cohort and true dependence possibilities

Use predecessor masks (0,0,1,1,2,5,13,77,3,F,1023) on (a,b,u,v,c,x,p,q,e,f,T), with F=39 (e∥f) or F=295=256+39 (true e<f). Both have width4 and exact maximum degree8, with antichain {c,x,p,e} and chain cover (a,u,x,f),(v,p,q),(b,c,T),(e). Their chosen E=(e,f,T) gives the same original exact (N,U,X)=(2423,847,1052), raw +851, with 738 b-first words. The thin old-order trio in either original parent is
a,u,x,v,p,q: (509,203,124), raw −37;
a,u,v,x,p,q: (438,183,165), raw +168;
a,v,u,x,p,q: (438,99,165), raw −84.
The true unequal cohorts sum to +47. This is an actual countercontrol to asking for separate positivity of either indebted reduced word or paying both from the same donor without summing its original single capacity. It gives no claim on other support strata.

---

## W537: #363 exact mask39→7, first {a,b,u,x}, second {a,b,u}

Independently checked proof, with strict original fixed-E sign. No reverse, other h2 supports, grading or ledger claim.

Source binding inherited from W513: Fathi v22 verification/degree_nine/two_chain/length_two_certificates.json, SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83. Native #363 zero-based flag0 has masks (0,0,1,1,2,5,13,77) on (a,b,u,v,c,x,p,q), reference 01235467, literal [[1,1],[9,1]], the original unit [u<b]+[c<x].

### Exact physical redundancy of the second u cut

Fix the actual exterior word E=(e,f,E') with h_c=2 and D_Q(e)={a,b,u,x}, D_Q(f)={a,b,u}. Although f does wait for u, f truly misses x. It cannot have e as a true predecessor, since x<e would force x<f, and the chosen E excludes f<e. In contrast, u<f is a genuine independent ancestor relation, not an assumed relation from exterior ordering. Q+e+f is an ideal. If E' is nonempty its first element genuinely succeeds c. Thus b,c,e,f all occur before this point; no such conclusion is needed for later exterior points versus c.

Temporarily remove b,c,e,f while retaining the whole remaining word. Let k count the old labels before first E', or all old marks if E' is empty. Since x<e and u<x, a,u,x are early and 3≤k≤6. The old ranks of u and x are r=s_u∈{2,3} and s=s_x≥r+1: only v can precede u after a, since both roofs require both u and v. v is not assumed early, let alone before e.

Put e after i old labels and f after j old labels, keeping e first at a tie. The truly required first x cut is i≥s. The truly required second u cut j≥r is then automatic because j≥i≥s>r. Thus the exact physical joint domain is s≤i≤j≤k. In particular the W535 common-x domain still holds even though the second support is really stronger and e,f remain incomparable. No edge is added, deleted or inferred from uniformity.

After adding the two holes, the actual b/c gaps are 0≤B≤C≤k+2 with B≤i, fixing b before c at equality. The first actual hole is the b stop; b<f follows because b<e and e comes first in this E. These are the full original words over that retained tape with no reduced-measure substitution. Their first hit is B≥r and second hit is C<s, since both actual holes follow x.

### Closed true coefficient and the rank-pair margin

Use q=k−s, W=binom(q+2,2), T_z=z(k+3)−binom(z,2). There are W true hole placements. The weight missing the first hit satisfies N−U=WT_r. The b gaps r≤B<s contribute W(T_s−T_r) first hits; those B≥s contribute sum_(B=s)^k (k+3−B)binom(k−B+2,2)=3binom(q+4,4), by hockey-stick. The latter formula follows from selecting both actual hole positions i,j after B, then any of the k+3−B actual c positions. For C<s, every B≤C is legal because i≥s; hence X=W binom(s+1,2). These are the true numerator and denominator.

Combining these counts gives raw score S_r=3(U+X)−2N with the exact factor
S_r/W=(q+4)(q+3)/4+(s−3r)(s+q+3)+s(s+2)+3binom(r,2).
For r=2, at fixed q the right side is increasing for s≥3; at s=3 it equals [(q−2)(q−3)+6]/4≥3/2 for every integral q≥0.

When r=3 the reduced word starts a,v,u. Switch the two adjacent old roots to a,u,v, retaining all other marks in place, exactly the same actual old early set, outside word and suffix. The switch is legal because both old roots need only a and their old successors remain later. It leaves s and the whole original slot menu unchanged, including the now genuine f u-cut, which remains automatic in each completed word. Therefore N and X agree across each real pair while U on the r=2 side gains exactly W(k+1), the legal additional B=2 and all k+1 c positions for each real i,j. These are equal masses by actual position correspondence, not by assuming reduced cohorts have equal probability. The inverse swap is unique.

The two original scores sum to a factor
(S_2+S_3)/W=(q+4)(q+3)/2+4s²+(2q−5)s−15q−33.
It increases with s≥4 at fixed q. Here 0≤q≤2, so evaluating at s=4 gives (q²−7q+34)/2≥12. Pair all r=3 old words as above; any unused r=2 word remains individually positive. Summing all exact original counts in the retained E now proves strict positivity.

### Physical control in the stated (stronger) exact second support

Use predecessor masks (0,0,1,1,2,5,13,77,39,7,1023) on (a,b,u,v,c,x,p,q,e,f,T). The pair e,f is genuinely incomparable; u<f and x∥f are true. This width4 parent has antichain {c,x,p,f} and chain cover (a,u,x,e),(v,p,q),(b,c,T),(f). Exact maximum degree is 8. The chosen genuine E=(e,f,T) has exact (N,U,X)=(1119,539,312), raw +315, and 270 words beginning with b. Its original a,v,u,x,p,q group is (225,81,60), raw −27; the actual same-E a,u,v,x,p,q pair is (225,123,60), raw +99. Their +72 realizes 12W. The whole original counts match W535 for this E only because the first true x cutoff already forces u<f on every counted word; the two parent relations on u,f are different.
