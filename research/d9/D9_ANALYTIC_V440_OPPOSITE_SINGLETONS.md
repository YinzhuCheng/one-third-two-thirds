# V440: close the seven-tail opposite-singleton residue

## Statement

Work in the original D9 singleton-minority entry with actual two-point private stem a1<q, private H of seven labels, and singleton b incomparable with the entire private ideal. All actual exterior labels are above a1 and b. H has three minima: F, Z, X, in their true native majority order. The original conditional no-balance entry gives b before q in minority, and b before F and Z, and F and Z before X, all in strict majority.

Suppose there is exactly one nonminimal tail label supported only by X (forming a two-label arm with X) and exactly one supported only by Z, and the other two nonminima do not introduce another sole nonfirst-root exception. In particular every actual non-arm private label has a real non-X minimal ancestor. They may also wait for X or its actual child. True exterior dependencies are arbitrary. Then the fixed original pair b,X is balanced. This proves the complete last (1,1) shard of the seven-tail index under its original entry hypothesis.

## Fixed original bank and real cutoffs

For a comparison, L=3[comparison]−1 and U=2−3[comparison]. Use
```
S=U(b<X)+32L(b<q)+12(L(X<F)+L(X<Z))+9(U(b<F)+U(b<Z)).
```
Every added term has negative original expectation in the native entry, so positive S gives the strict upper bound for b<X. Lower is proved separately.

Delete b. If the first actual exterior precedes q, exactly two genuine b slots both hit b<q,b<X,b<F,b<Z. Thus original S is at least 42 on that word and L(b<X) equals four. Otherwise fix a genuine internal arm word and genuine base on the other five H labels and every actual exterior. Let d≤6 be the base rank of first exterior (d=6 sentinel if it does not exist), k≤2 the arm count before that exterior, and A the number of base labels before X. The number of genuine b slots is N=k+d+2, two hit b<q, and 3+min(A,d−1) hit b<X. For either earlier-native root t=F or Z, use t also for its literal base rank. If that rank is at least d, all b positions hit b<t. Otherwise exactly t+2 plus the number of arm labels before t hit. These counts are original weights.

All true base-to-arm relations are impossible: the other private points have non-X ancestors, and exteriors cannot precede an ideal. The last arm label is incomparable with b, so the prefix before its first real base successor has length at most eight. If no successor, the full base has length at most eight. Keep the uniform weak-gap reference on the full base clipped at gap eight, and impose all actual upper constraints, including the true first successor if present. In particular the reference retains the original ranks of d,F,Z.

## Earlier private gates do not lose the bank

Condition on k and the exact late arm placements. When k=2, the first two real gaps are p1≤p2 in [0,d−1], uniform under their actual upper caps p1≤A1, p2≤B, normalized A1≤B. For an early root t<d its changing part in S is
```
(36N−27) ([p1<t] − α[p2<t]),    α=3/(4N−3)<1/d.
```
With only the p2 cap, if B≥t−1, the bracket's mean is
```
t[2B+3−t−α(t+1)] / [(B+1)(B+2)].
```
It decreases in B: subtracting the next value gives a positive multiple of B+2−t−α(t+1), which is nonnegative. At B=t−1 its value is 1−α. Adding a p1 cap at or above t deletes only pairs contributing zero, so cannot lower the mean. If that cap is below t, the first indicator is forced and the mean is at least 1−α, also no lower than the unrestricted mean. This proves the needed comparison for each actual early root separately. For k=1 the changing part is a positive multiple of a single early indicator; k=0 requires no early allocation. The remaining −3 min(A,d−1) only improves under these actual decreasing caps. Late root terms cannot change within a fixed early allocation.

Thus we can lower-bound the original conditional sums by an unrestricted early-allocation average at the same k and late placements. This averaged score itself improves as the arm moves earlier. In fact, with e early roots and G_t(d,k)=binom(d−t+k−1,k)/binom(d+k−1,k), the early composition has expected number of arm labels before t equal to tk/d, and Pr(A≥t)=G_t(d,k). The linear part in k has slope 27(e−sum_early(t/d))≥0. The subtracted terms G_t(d,k) and (k+d+2)G_t(d,k) both decrease in k. For the latter, the consecutive ratio is ((k+d+3)/(k+d+2))((k+d−t)/(k+d))≤1. At k=0 the actual A still governs late indicators; moving X earlier improves them, and at k≥1 all late roots follow X. Consequently the averaged score is decreasing in the full arm gaps. Positive association on the uniform weak-gap lattice now permits the second comparison: condition on **all actual upper caps**, applied to this averaged function. Enlarging the free reference to gap eight also gives a lower bound by the same nesting comparison. This preserves actual admitted multiplicities; it does not replace the true exterior order distribution.

## Reference sign without a table of configurations

On the final free gap-eight reference write G_j=binom(10−j,2)/45. For t<d, the exact reference b<t hit expectation is t+2+2t/9; conditional on A≥t the mean N is d+2+2(d−t)/(9−t). For t≥d its corresponding conditional N is d+2. Substitution in S shows that, among early ranks, increasing t increases its contribution: the adjacent difference is
```
−33 + (2/5)[(20−2t)d+54−8t] > 0   for t≤d−2≤4.
```
Each late rank is also worst as early as possible. Thus it suffices to take early ranks 1,2 when both are early, 1,d for one early, and late ranks d,d+1 otherwise, always a lower bound.

* No early roots: S≥183−3 sum_(j<d)G_j−(4/5)(d+2)(9−d)^2. This is positive since the integer product is at most 196 and the sum at most 22/9.
* One early root: S≥498/5−3d−3 sum_(j<d)G_j−36(d+2)G_d. At d=2 it is 8/5. The increments are positive for d=2 through 5, as G_d(3d−4)/(10−d)=(9−d)(3d−4)/90 increases on this range.
* Two early roots: S≥(6/5)d+8/5−3 sum_(j<d)G_j. Its increments are 6/5−3G_d, so the minimum is at d=4, equal to 11/15.

These inequalities prove the signs from the real rank formulas rather than checking a finite source table.

## Lower sign

The original lower signed sum for b<X is 7−d−k+3 min(A,d−1). It is pointwise nonnegative except potentially d=6,k=2. In that case all private labels precede the first exterior. The first base label is a genuine non-X root, since every other private nonminimum has a non-X ancestor. If s X labels occupy the first two actual gaps, hold s and the later allocations fixed. A gate at rank two depends only on s; no earlier gate constrains this allocation. The two initial gaps are uniform at fixed s, and E[min(A,5)]≥1/(s+1)≥1/3 for s≥1 (if s=0, A≥2). This pays the possible −1 exactly. A genuine base with both non-X roots first gives strict positive mass by the same three-gap argument; it exists because both are true minima, and all arm labels can be placed before the first other private gate. Hence the original lower total is strict. The same original fixed b,X is balanced.

## Exact index result

The pinned V439 original-index replay left exactly 2,087 seven-tail references, all (1,1). In every one of them, selecting the later of the two nonfirst actual minima gives the hypothesis above. The anti-join adds all 2,087 with zero literal or prior structural overlap: 80 shapes, 691 banks, 1,755 tier-0 and 332 tier-1. A second identity audit also checked the 1,772 references that previously relied only on the native literal-weight ledger. All are covered by the already proved structural predicates: 61 by the disjoint fourth-payload rule, 176 by the gated fourth-payload rule, 1,358 by the short-arm rule, and 177 by the opposite-singleton rule here. These are provenance upgrades, not additional coverage credits. The identity audit and finite physical checks do not carry any of the analytic signs.

| Seven-tail metric | V439 | V440 |
|---|---:|---:|
| Original references | 84,147 | 84,147 |
| Original literal-weight ledger | 22,871 | 22,871 |
| Structural analytic coverage | 80,288 | 84,147 |
| Union of structural and literal coverage | 82,060 | 84,147 |
| Outside the union | 2,087 | 0 |

Every seven-tail reference now has a structural analytic proof, including those 1,772 already covered by literal weights. The original literal-weight ledger remains intact. This closes the seven-tail index, not every other D9 branch.
