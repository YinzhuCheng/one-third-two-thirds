# W623: fixed alternate anchors for the genuine exclusive-upper chain

**Result.** Let u,v be actual incomparable elements of a finite poset, with the same entire strict downset and nested entire strict uppers (U(v)\subseteq U(u)). If the genuine exclusive strict uppers of u form a chain (e_1<\cdots<e_m), then the original whole-poset law has a fixed balanced pair among (u,v) and (v,e_j), with an exact rule for choosing j. In the two-exclusive case, if the original root pair fails then **(v,e_1)** is always balanced, with no common-rail conditions. This applies to both genuine common-rail failure examples of W622. It is a fixed original pair, not a pair selected per exterior order. No new native score, replication of the previous rail proof, or literature novelty claim.

## 1. Exact involution at the first exclusive, even if the rest do not form a chain

Suppose the actual exclusive set (S=U(u)\setminus U(v)) has a genuine **least** element e (a merely minimal member does not suffice). Each strict u-successor not shared is in S and follows e or is e. u<v probability is at least 1/2 by the following original-word exchange. Swapping the occupied sites of u and v is an exact bijection
$
\{v<u\}\longleftrightarrow\{u<v<e\}.
$
The genuine lower sets match; every strict shared upper was after both, and every strict exclusive upper stays after both thanks to u<e on the target and the displayed e-cut. No stationary labels are moved. Because u<e really holds, original event v<e is the disjoint union of these two equinumerous actual classes. Therefore
$
\Pr(v<e)=2\Pr(v<u)=2(1-\Pr(u<v)).
$
This exact identity even preserves the reduced tape of all labels other than u,v, but the final choice of pair is made from the summed original law, never from a reduced tape.

For a finite exclusive set of m elements, even without a chain, original u<v maps to v<u with multiplicity at most m+1. Take the actual list of exclusive labels before v in the source word and rotate the occupied sites of u, that list, and v to v,u, that same list, stably. Any unmoved upper of an exclusive label is an exclusive or a shared upper and occurs after the old v (otherwise it was in the moved list). The actual relative order of moved labels stays fixed; all move later, while v moves earlier but still obeys its same lower set. Thus legal. In a given target, a preimage with list length k must use the first k exclusive labels in target's original exclusive order; all unrotated exclusive labels were after the old v. The inverse is unique if it exists. Thus (Pr(u<v)≤(m+1)/(m+2)). In particular if m≤4 and a genuine least exclusive exists, (Pr(u<v)≤5/6). If u,v fails it fails with (P(u<v)>2/3), and the exact involution gives (Pr(v<e)∈[1/3,2/3)); that single fixed alternate works. This part needs cardinality ≤4 and a true least, not the stronger chain assumption.

## 2. Exact fixed-anchor rule on an arbitrarily long true exclusive chain

Suppose now the exclusive set really is the chain (e_1<\dots<e_m), possibly longer than four. Let (A=#\{v<u\}). Apply the original stable rotation from §1: since the original chain is genuine, list k is exactly (e_1,\dots,e_k). For each k let (A_k) be the number of genuine target v<u words whose width-k inverse is legal, with (A_0=A) (ordinary swap always restores). These are counts in one and the same original probability space.

The genuine target starts in order v,u,e_1,…,e_m (with other marks interposed). A width-k inverse sends those occupied v,u,e_1,…,e_k sites to u,e_1,…,e_k,v. Its precise tests are: for each i≤k, every true predecessor of (e_i) outside ({u,e_1,\dots,e_{i-1}}) lies before its destination (the old u site if i=1, the old e_{i-1} site otherwise); and every true shared strict upper lies after the old e_k site. The first tests concern labels not moved; the excluded earlier chain predecessors move earlier in their true order. The second tests make the v move legal; there is no harm to the unmoved exclusive suffix. These are sufficient and necessary. They are nested with k, so (A=A_0\ge A_1\ge\cdots\ge A_m\ge0).

Every original u<v word occurs once in its own k-level and no choice of relative order is discarded. Therefore the original total is (N=A+\sum_{k=0}^m A_k). For each fixed j, event v<e_j is either v<u, or an original u<v with exactly k≤j−1 exclusive labels before v. Thus in the whole original measure
$
q_j=\Pr(v<e_j)=\frac{A+\sum_{k=0}^{j-1}A_k}{N},\qquad
q_{j+1}-q_j=A_j/N.
$
If u,v is already balanced it can be used. Otherwise (A/N<1/3); q_1=2A/N<2/3 while q_m=1−A_m/N≥1−A/N>2/3 (the case m≤1 cannot be unbalanced). Choose the first index (j) with (q_j≥1/3) in the **unconditional actual distribution**. If j=1 it works by the preceding upper bound. Otherwise the single jump is at most A/N<1/3, so (q_j<2/3). The result is one fixed pair for the parent. The index does not need to be the same for all parents and is not chosen anew when the original exterior order changes.

There is also an exact degree-scaled shortlist. Because (A,A,A_1,\dots,A_m) is nonincreasing and its sum is N, each prefix average is at least the total average. Hence (q_j≥(j+1)/(m+2)). Every true exclusive is incomparable with v, as is u. For Δ≤9 alone, m≤8, so if the third anchor exists then (q_3≥4/10>1/3); for shorter chains the same crossing proof gives a feasible anchor among the existing first three. In true three-direct free-b geometry with a genuine third leaf w sharing the same strict lower set and b incomparable to v, the three actual incomparables u,w,b are distinct from the exclusive set. Thus m≤6 and if e_2 exists then (q_2≥3/8>1/3); first or second suffices.

## 3. Exact alternate pair on the two rail failures and physical anchor boundary

For W622's actual two-exclusive controls the identity from §1 gives:
- pure same-side actual chain saturation (N=2800), u<v count2100; original alternate v<e_1 count1400, probability 1/2.
- common-rail upper-gate failure (N=3640), u<v count2520; true alternate v<e_1 count2240, probability 8/13.
- common-rail lower-gate failure (N=2200), u<v count1550; true alternate v<e_1 count1300, probability 13/22.
- on the common-rail success boundary (N=5040), u<v count3360, the alternate also gives 2/3 exactly. Thus dropping either of W622's repayment guards need not preserve the old pair, but for two true exclusive chain points it does not prevent this other fixed pair. No D(e_1) purity or common-upper anchoring test is required for this alternate.

For a physical reason e_1 alone cannot extend beyond four even in three-direct free-b Δ9, use labels ((a,b,u,v,w,e_1,e_2,e_3,e_4,e_5,T)) and original closed predecessor masks
$
(0,0,1,1,1,5,37,101,229,485,1023).
$
a is below all except b; b is a genuine global minimum with only T above it; u,v,w have exact lower set {a}; the true exclusive chain of u over v is e_1<⋯<e_5. b has exact incomparable degree9, and width4 follows by covering with a,u,e_1,…,e_5,T plus singletons b,v,w, with witnessed antichain {b,u,v,w}. The chain u,e_1,…,e_5 lies after a; v has seven positions among it, then w eight positions after a and b ten genuine positions before T. Thus N560, each v position count80, and the original probabilities are
$
P(u<v)=6/7,quad P(v<e_1)=2/7,quad P(v<e_2)=3/7.
$
Both the old fixed pair and the first alternate genuinely fail the balance interval, while the second alternate works. There is no per-E or relabeling substitute in that calculation.

The bound on a third anchor for unrestricted degree-nine is also sharp for this candidate sequence: use common bottom a, chain u<e_1<⋯<e_8 above a and singleton v above a incomparable to that whole chain. Width2, actual v degree9, with ten literal v slots; the first two anchors give 2/10 and 3/10, the third 4/10. This latter control is not a three-direct free-b parent. No conclusion is made if strict upper sets are not truly nested, or if a nonchain exclusive set lacks a genuine least; in particular closeness of first-stop ranks does not imply these actual global support guards.


Independent review rederived the nested exact inverse conditions, including the nonchain stable insertion guard, and independently replayed the physical five-anchor and eight-anchor controls. No new source-ledger row.
