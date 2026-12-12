# Width 4: the isolated element lies below the private successors of the first tail element

This is a paper reduction for a precisely defined subfamily of the original width-four obligations. Use established stem entrance in full original poset: A=P minus the principal upset of true minimum b; |A|≤9; initial chain a1<a2 below H=A minus the stem; x first H label in the global majority reference, b<a2 has probability <1/3 and b<x has probability >2/3 in absence of balance. Suppose Inc_H(x)={y,z,w}, with y<z and w isolated within this ideal. **Additional hypothesis: (w) is below every strict successor of (x) in (H).** All exterior degrees up to full D9 allowed. The gate depends on true comparabilities in H, hence can be computed directly on each immutable source tail key. There are two possible orders of (y,w) in the fixed majority reference. No assumption of choosing the reference after conditioning.

Fix a retained true extension after deleting b,x, with the law tilted by its number of genuine completions. Use p=P(b<x), q=P(b<a2), Y=P(y<x), W=P(w<x) on this conditional uniform completion law. On this same word, G denotes the realized indicator of the order on y,w opposite their fixed reference. We prove:
* Reference y<w: p≤−5/12+7q/3+Y/2+W/6+G/4.
* Reference w<y: p≤−1/8+7q/4+(Y+W)/4+G/8.
Expectations of q,Y,W,G in the original law are each strictly below 1/3 (possibly zero). Either bound then gives original p<2/3, contradiction.

## True slot structure shared across all retained words

A is an ideal; only a1,a2 are predecessors of x. Legal x slots run from just after a2 up to immediately before its first true successor. Before placing x, the first exterior label is the first member of P outside A∪{b}; b slots can occur anywhere before it. Each legal x slot is weighted by its exact number n of b slots, including both orders in the shared gap whenever legal.

If this exterior is before a2, n≤2 and q=p=1, so both inequalities hold without rank restrictions. Otherwise, if all x slots are before this exterior (or exterior is empty), the slots are indexed by r=0,…,s≤3, the number of y,z,w before x. They share n≥s+4. **If w has not been passed (s<r_w, its rank among the three blockers), then n=s+4 exactly:** the stem has passed and every successor of x in H is after w by the gate, so the first x-successor cannot stop x before w unless that successor is the first exterior. This statement holds separately in every retained word of a single poset, with the same actual w and successor set.

If both early and late x slots exist, put j=# of blockers before the first exterior. All private points in this prefix other than the stem are blockers, as no true successor of x can precede it in a crossing fiber. Early slots r=0,…,j have n=j+4, late slots have n=j+3. At an early slot np=3+r and nq=2, while at any late slot np=n and nq=2. The count of late slots is at most k+(s−j), where k≤5 is the number of actually crossed exterior labels; D9 gives k≤5 after accounting for b,y,z,w. More precisely, any late slot with exactly r=j blockers already passed costs one crossed exterior label, so there can be at most five such slots (the first exterior creates the first one). These counts keep both possible orders when b and x occupy the same gap. All the calculations below work with unnormalized counts on this retained word.

## Reference y<w

Multiply (left minus right) by 12n in each slot. At any early slot the difference is
12r−20+n(5−6[y<x]−2[w<x]−3G).
At any late slot it is n(17−6[y<x]−2[w<x]−3G)−56.
All late slots independently pay: for j=0 even 17·3−56<0; when y precedes w in the retained word, y is first among the three, so j=1,2 use coefficient at most 11 and n≤5, and at j=3 the coefficient is 9 with n=6. When w precedes y, w is first; j=1 gives coefficient at most 12 and n=4, j≥2 gives coefficient 6 and n≤6.

For early slots let r=0,…,s (use s=j for a crossing fiber). The sum is (s+1)(6s−20)+nΓ. If G=0, y is first, w at rank h=2 or 3; Γ=5−s−2(s+1−h)_+. If s<h, n=s+4 and the sum simplifies to s(5s−13)≤0, since s≤2. If s≥h, then s=2 has Γ≤1 and base −24 with n≤10, while s=3 has Γ≤0 and negative base. If G=1, w,y,z are in that order, and Γ=2−6(s−1)_+. At s=0, n=4 and the base −20 covers the charge; at s=1 the base −28 covers a charge at most 20; s≥2 has both terms nonpositive. This proves the first inequality.

## Reference w<y

Multiply (left minus right) by 8n. Early difference 8r−4+n(1−2[y<x]−2[w<x]−G); late difference n(9−2[y<x]−2[w<x]−G)−28. With s as above, the early sum is 4(s+1)(s−1)+nΓ. If G=0, w,y,z in that order give Γ=1−s−2(s−1)_+. At s=0, n=4 gives exact zero; s=1 gives zero; at s=2,3 use n≥s+4 to get negative. If G=1, y is first and w at rank h=2 or 3; Γ=−2s−2(s+1−h)_+, which pays the base for all s≤3.

For late slots with G=0, j=0 gives coefficient at most 9 and n=3; j=1 gives coefficient at most 7 and n=4; j=2 gives coefficient 5 and n=5. At j=3 the difference is +2 per late slot. There are at most five late slots, all r=j=3, and the actual early sum for s=j=3,n=7 is −10. For G=1, j=0,1,3 pay pointwise. At j=2, only r=2 with w still unpassed can owe, and the difference is +2 per such slot. There are at most five, since all have r=j and each crosses a distinct incomparable exterior; the actual early sum s=j=2,n=6 is at most −12. Thus the two possible late charges are paid by the very same retained word, once. This proves the second inequality.

## Appendix: verification and source correspondence

The proof counts direct comparisons in the original conditional law, not a distribution made uniform after deleting b and x. In either inequality, substituting the strict upper bound 1/3 for the indicated original comparison probabilities gives a strict upper bound 2/3 for the original probability of b before x. A separate review checked both reference directions, all initial and late counts, and the two cases with positive late terms. The proof does not rely on a sign scan.

In the frozen stem2 reference index, first retain the earlier unresolved three-element incomparable set consisting of one two-element chain and an isolated element. Exclude keys already covered by a minimal tail label with at most one tail incomparable. The extra hypothesis is then read in the literal tail predecessor masks: the bit of the isolated element w is present in every tail mask containing the bit of x. There are 934 distinct keys, all with a unique original reference. Counts by tail length 4, 5, 6, 7 are 3, 14, 93, 824. Sorted tuple comma-separated LF digest 118127c9d3f2e01826003e568a9207f825dd8727121857506a8a545eed454be0. This leaves 5,481 original keys in the earlier 6,415-key shape without this hypothesis and does not claim those keys are original-certificate-only.
