# V436: four-label arm with its remaining private point disjoint

## The true shape and what is proved

Use the native two-point private stem a1<q with seven actual private tail labels H and a singleton b incomparable with the entire private ideal. All actual exterior labels are above a1,b. The maximum incomparability degree is at most nine. The original native minority condition is Pr(b<q)<1/3.

There are three actual tail minima X,y,z. Three of the four nonminima succeed X but neither y nor z, forming a four-label arm with X. The remaining nonminimum Q succeeds one or both of y,z but not X. Consequently Q is incomparable with the whole arm: Q cannot succeed an arm label without succeeding X, and it cannot precede an exclusively X-supported label. No restrictions are added on the actual exterior or its dependencies. Then the same original pair b,X is balanced, apart from the empty-exterior case, in which the pair y,z is balanced by direct exchange with at most one exclusive successor.

## A comparison that uses the native minority condition

Write the signed scores of a full original linear extension as
```
L_q = 3[b<q]−1
U_X = 2−3[b<X]
L_X = 3[b<X]−1.
```
The key is to prove a positive total of S=U_X+(9/8)L_q in the original law, rather than trying to prove U_X positive in every ambient poset. The native premise makes the total L_q negative, so this implies a positive total U_X. We separately prove that L_X is positive.

Delete b. If a true exterior occurs before q, the first such point is immediately after a1 and there are exactly two b slots, both before q and X. This gives total S=5/2 and L_X=4 for that genuine word. For the remaining words q is before the first exterior. Fix an actual word on the four-label arm and an actual base word on y,z,Q and all exterior labels. Their true internal orders remain fixed. Let d be the base rank of the first exterior, so 1≤d≤4; let R be the count of arm labels before that exterior and let A be the number of base labels preceding X itself. A selected actual merge has exactly N=R+d+2 original b-restorations. Exactly two hit b<q and exactly 3+min(A,d−1) hit b<X. Consequently its original signed sum is
```
S = (7/8)(R+d)−1/2−3 min(A,d−1).
```

## Degree cap and monotone original weights

In a fixed arm word its actual last label is already incomparable with b,y,z,Q. If it has no true exterior successor, at most five actual exterior labels exist, so the base length is at most eight. Otherwise its first actual exterior successor is among the first six exterior labels (any earlier exterior is incomparable with it). In the base this successor has rank at most nine and all four arm labels must precede it. We can therefore keep an effective uniform reference grid with base length M≤8, before that successor, while all remaining true cutoffs simply restrict the allowed arm gaps. The shape permits no actual incoming constraint from the base to the arm; only arm-to-exterior constraints. Thus these are upper coordinate caps on weakly increasing arm gaps. The displayed score S decreases as those gaps move later. By positive association on the uniform weak-gap lattice, conditioning on the genuine upper caps cannot lower its mean. The reference is used only for this inequality on b-deleted words; signed totals still count real b-restorations.

For four arm labels on the reference grid, E[R+d]=d(1+4/(M+1)) and
```
E[min(A,d−1)] = sum_{j=1}^{d−1} binom(M−j+4,4)/binom(M+4,4).
```
These identities include d=M+1 if the first exterior is just beyond the effective prefix. The reference expectation for S decreases with M: the first term decreases and the tail probabilities in the subtracted term increase. At M=8 the first three tail probabilities are 2/3,14/33,14/55. Thus the four possible reference means of S (d=1,2,3,4) are respectively 55/72, 1/36, 5/264 and 257/495, all positive. This is a closed expectation bound for every grid, not a finite verification of the original cutoffs.

For L_X, hold fixed R and the arrangement after the first exterior. No actual cross constraint distinguishes the allocation of early arm labels in the first d gaps (Q is disjoint from the arm and every actual cross gate is at or after the first exterior). Those early allocations are uniform among their true weak compositions. The mean original lower score is therefore
```
7−d−R + 3(d−1)/(R+1).
```
It decreases with R. At R=4 its smallest possible value for d≤4 is 4/5. This gives the lower bound on the original selected pair. Finally the true native minority condition, and the positive mixed sum S, give the missing original upper bound. Neither the compare pair nor the multiplier varies between words or exterior regions.

The native assumption matters. In label order (a1,q,X,y,z,U1,U2,U3,Q,b,exterior...), transitive masks (0,1,3,3,3,7,39,103,27,0,795) give a degree-nine, width-four control with N=1288, b<X=530 and b<q=280. Changing the exterior to (523,1547,3595,7707,16155) gives another degree-nine, width-four parent with N=54560, b<X=36837 and b<q=18810. The latter is outside the native minority guard: the first comparison really exceeds 2/3, while b,q is already balanced. The mixed score still has the predicted positive sign. This is a boundary of the stronger unconditioned assertion, not a conjecture counterexample.

## Exact source effect

On the immutable V435 uncovered seven-tail references, this criterion selects 299 original references across eight raw shapes and 139 raw banks. It adds 209 in the (3,0) shard: 145 with Q supported by the original first root alone and 64 with Q supported by both non-arm roots. It also adds all 90 remaining (3,1) references, in which Q is supported by the other non-arm root alone. The proof is indifferent to which non-arm root Q depends on. There is no overlap with the original literal-weight ledger. The result is a paper analytic replacement; the exact source replay is used only to bind identities.

| Seven-tail metric | V435 | V436 |
|---|---:|---:|
| Original references | 84,147 | 84,147 |
| Original literal-weight ledger | 22,871 | 22,871 |
| Structural analytic coverage | 74,260 | 74,559 |
| Union of literal and structural coverage | 76,032 | 76,331 |
| Outside the union | 8,115 | 7,816 |

The 834 other (3,0) references, in which Q does depend on the structural arm root, are not claimed here. Neither are other D9 branches changed.
