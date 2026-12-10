# D9: exact passive-slot insertion and local swap audit (2026-12-10)

## Exact insertion kernel
Fix a true exterior order and a placement of active names with occupancies m_g. Each passive name j has a fixed legal gap set I_j in this order, with no inter-passive precedence. The factorial-weighted sum of extensions of this active placement, divided by the active factorial weight, is
```
sum over set partitions π of the passive names:
  product over blocks C in π:
    (|C|-1)! * sum over g in intersection_{j in C} I_j of (m_g+1).
```
Indeed in gap g, adding q names multiplies the weight by (m_g+1) rising q. This is the count of permutations on those names with each cycle given one of m_g+1 colors. Choose the labeled blocks first, then the cyclic ordering and admissible gap for each block. Same-gap correlations are exact, not independent. With two passive names this is the product of the two single-insertion sums plus one true common-gap sum. If a score class depends on the inserted occupancies, retain those occupancies before combining or taking a negative part.

## Width-six stress test
Names A,B,C,D=31,21,22,13 between fixed 40 and 04, true weights (5,6,6,6,5). Scores are scaled by 14!. The guard is separation balance minus near-order net deficits (exterior inversions 1 or 2) and far-order 15-class-plus-remainder deficits. Independent exact checking of the signed four-slot mechanism gives 32 live outer orders and a unique global minimum 810 at ABCD. The other adjacent local minima BDAC and CDAB have exact guard values 468886 and 748652. Sorting descends except for middle DA: the two incident edges must be retained there. For the allowed swaps the smallest independently checked margin from the change bound is 15768. Each near order pays its own internal debts; no contribution is shared across orders.

This is a local finite-arithmetic reduction, not a purely symbolic proof. Also it is a deliberately enlarged stress test: the extra 21 violates the real D9 capacity n_2+f_2+f_3≤2 in the presence of 22 and 31. When all five full-depth types occur, the sixth type has depth at most 2, and the full-depth spine is ordered 40→31→22→13→04 in a genuine original majority order. A next transfer should work on insertion into that spine, rather than extending adjacent sorting to impossible majority orders.

## Width-four source-local work
Section 4.2 source node #356 references 2 and 3 have independently checked finite shared-slot bounds 492 and 444, respectively. The third reference requires two real named deadlines and keeps their directed comparison. These replace individual source checks only; they do not establish whole-width coverage.
