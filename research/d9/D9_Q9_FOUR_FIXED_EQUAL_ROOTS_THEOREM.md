# Q9 with equal roots: one fixed four-comparison inequality

## Statement

Let the actual marked ideal be \(a,b,u,v,c,r,s,H,T\) with strict predecessor masks \((0,0,1,1,2,7,7,m_H,m_T)\). A mask is the sum of \(2^i\) over complete strict predecessors in this zero-based list. Assume D9 and that all true outside points are above \(a\). Use one of the following native entrances, with the true outside support and rank bounds specified in the linked proofs. The entrance conditions concern the full poset, not only its marked ideal.

| \(m_H\) | \(m_T\) | Original ordinals | Verified whole-scope proof |
|---:|:---|:---|:---|
| 39 | 103 | 990 | [Single common-root case](D9_Q9_FOUR_FIXED_EQUAL_ROOTS_H39_T103_ORD990_PAPER.md) |
| 39 | 79, 111 | 988, 992 | [Actual \(v\) predecessor of \(T\)](D9_Q9_FOUR_FIXED_EQUAL_ROOTS_H39_V_PARENT_T79_T111_PAPER.md) |
| 47 | 79, 103, 111 | 1005, 1009, 1013 | [Actual \(v\) predecessor of \(H\)](D9_Q9_FOUR_FIXED_EQUAL_ROOTS_H47_TRIO_PAPER.md) |
| 39 | 231, 239 | 996, 997 | [Actual \(H\) predecessor of \(T\)](D9_Q9_FOUR_FIXED_EQUAL_ROOTS_H39_TRUE_H_BEFORE_T_CHAIN_PAPER.md) |

In the uniform linear-extension law of the original poset,
\[
\Pr(v\prec u)+\Pr(c\prec v)+\Pr(r\prec c)+\Pr(s\prec r)>\frac43.
\]
The original reference is the same literal throughout, \(012345678\), phase 0, mode 0. The four comparisons are fixed before any exterior word or coordinate is observed.

## Shared proof mechanism and boundaries

1. **Condition under the original law.** Keep the true exterior order and condition on its ordered coordinates. Each insertion integral retains every legal order and its exact mass. The rank bounds control actual first-successor cutoffs; they do not license replacing the exterior by a more favorable one.
2. **Exchange only in the common admissible interval.** The roots \(r,s\) have equal complete predecessor sets, not necessarily equal successor sets. In the part where exchanging their positions preserves all later release constraints, add the signed integrands before bounding. Where the actual \(H\) or \(T\) release changes, keep the difference or account for the unpaired region. In particular \(H\) between the roots is not paired by the exchange for T231/T239.
3. **Control the residual with its actual nonnegative weight.** A useful shared elementary step is this: if \(A(t)=\int_l^t f(x)\,dx\ge0\) and \(w\ge0\) is nonincreasing, then \(\int_l^h f(x)w(x)\,dx\ge0\), by integrating by parts (or by using the measure \(-dw\)). This is a statement about the signed primitive, not a pointwise sign on \(f\). In the H47 proof it preserves the true late-\(v\) correction under the decreasing release weight. Other branches use their own exact partial integrals or bounds. The distinct positive regions may be used only once.

These common steps organize the four linked proofs; they do not prove positivity for arbitrary successor sets. The different release relations are the substantive boundary conditions.

## Exact scope and proof grade

In both width four and width five the eight original obligations each have one native alias. The key and alias joins have empty complement within this eight-key set. The same argument is width-independent once its true source conditions and D9 hold. No finite configuration or coefficient sign scan bears weight in the four linked proofs. The unequal-root ord1119, different original references, and other Q9 fixed-score families are not covered by this theorem.
