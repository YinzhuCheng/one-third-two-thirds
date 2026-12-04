# V435: the exclusive four-payload fan, without a condition on the true exterior

## Result

Consider a D9 poset in the singleton-minority branch with two actual private stem labels a1<q, followed by a genuine seven-point private tail H. The singleton b is incomparable with that whole private ideal, and all genuine exterior labels are above a1 and b. Suppose H has exactly three minima x,y,z and each of its four other labels succeeds x but neither y nor z. The five labels consisting of x and those four descendants will be called the x-arm; it need not be a chain, and x need not be first in the native majority reference.

Then the original full poset has a balanced pair. Arbitrary actual exterior dependencies on the five x-arm labels are permitted. The proof uses original linear-extension multiplicities, and no finite sign table.

## First branch: the near twins

The actual y,z predecessor sets agree. In addition to each other they are both incomparable with b and the whole five-label x-arm. If one actual exterior is incomparable with both y,z, each degree budget leaves at most one exclusive actual successor. This makes y,z balanced by a direct bounded-preimage argument: in an extension swap them unless the unique successor of the earlier one lies between them. In that case rotate the three slots (early root, its unique successor, late root) into (late root, early root, unique successor). The successor being moved right cannot cross its own successor, because any such label is also above the late root. Both moves remain genuine and each move type has at most one inverse. Reversing the names establishes both bounds. With no exterior points y,z are actual twins, so their probability is exactly one half.

## Second branch: all exterior points see at least one of y,z

Assume the exterior is nonempty. In a b-deleted extension, the stem remains before the tail and every exterior label: either its order is forced, or these statements follow from the actual root relations and the hypothesis that every exterior succeeds at least one of y,z. Fix one genuine internal x-arm word and one genuine word of the other labels y,z and the exterior, called the base. The first actual exterior has base rank d=2 or d=3. The only cross requirements are actual x-arm labels preceding specified exterior labels. They are literal inequalities on the insertion gaps of the fixed arm word. Every completed b-deleted extension is counted once by its genuine words and allowed gaps.

**A bounded reference without an ordinal-tail assumption.** The last arm label is already incomparable with b,y,z. Thus at most six exterior labels can be incomparable with it. If it has no true exterior successor the base length is at most eight. Otherwise its first actual successor in the base has rank at most nine, and all five arm positions must precede that label, leaving an effective reference base length M≤8. In either case the remaining true constraints are upper coordinate bounds on the five weakly increasing arm gaps.

Let J be the number of arm labels before the first exterior, and let A be the number of base labels before x (the first arm label). The true count of b-restorations is J+d+2, of which 3+min(A,d−1) hit b<x. So the original upper score 2−3[b<x], summed over all b positions, has value
```
2J+2d−5−3 min(A,d−1).
```
It decreases as the actual arm gaps move later. The uniform weak-gap lattice is log-supermodular; conditioning on the actual decreasing cap event cannot lower the mean of this decreasing score. In the reference with effective base length M, E[J]=5d/(M+1), and the probability that the first j base labels precede x is
```
G_j = binom(M−j+5,5) / binom(M+5,5).
```
These identities also apply when the first exterior is the anchor just beyond the effective reference prefix (d=M+1). The upper means are
```
U_d = 10d/(M+1)+2d−5−3 sum_{j=1}^{d−1} G_j .
```
They decrease with M. At M=8 their values for d=2,3 are −73/117 and 165/117 respectively.

For every true d=2 base, move its late root y or z immediately after the first root. This is a genuine d=3 base. Every exterior label's rank weakly increases, so every actual arm cutoff weakly relaxes on the same full gap grid; the donor admits at least as many real arm placements as the debtor. In reversing the move there are at most two possible old positions: any exterior crossed by that root was incomparable to it, while it already has seven other incomparable labels (b, the other base root, and all five arm labels). The same donor's upper margin pays both possible debts strictly, since 165>2·73. This compares exact admitted structural multiplicities, not a uniform exterior sample.

For the lower score 3[b<x]−1, fix J and all late arm placements. None of the real cross gates distinguishes how the J early arm labels occupy their first d gaps: all actual gates occur at or after the first exterior. Those early allocations are genuinely uniform weak compositions, so the lower mean is
```
7−d−J + 3 sum_{j=1}^{d−1} binom(d−j+J−1,J)/binom(d+J−1,J).
```
It decreases in J and is respectively 1/2 or 0 at J=5 for d=2 or3. It is therefore nonnegative throughout. This proves that the fixed original b,x is balanced in the second branch, even if there is no actual d=2 base. The proof uses neither a specific exterior length nor a choice of pair that changes from one extension to another.

A width-four, degree-nine physical example has real dependencies on multiple arm labels and seven exterior labels. In label order (a1,q,x,y,z,U1,U2,U3,U4,b,E1,E2,F1,F2,C1,C2,C7), its transitive masks are (0,1,3,3,3,7,39,103,231,0,523,1547,531,4627,543,32287,32767). Its counts are N=1115400 and b<x=668850. The example is not needed by the argument.

## Binding to the original seven-tail reference index

The prior V415 literal-weight ledger is unchanged. Replaying the pinned original source identities against its immutable V415 roster, the structural predicate above occurs in exactly 483 seven-tail references. Of these, 345 were already structurally covered, including 167 in the old literal-weight ledger. The other 138 are exactly the V415 uncovered (4,0) shard, with no literal overlap, across ten raw shapes and sixty raw banks. Their first native majority root is not the structural x (which occurs at canonical position 2 in 115 references and at position 3 in 23, using one-based positions). The shape proof is independent of that order.

| Seven-tail metric | V415 | V435 |
|---|---:|---:|
| Original references | 84,147 | 84,147 |
| Native literal-weight ledger | 22,871 | 22,871 |
| Structural analytic coverage | 74,122 | 74,260 |
| Union of literal and structural coverage | 75,894 | 76,032 |
| Outside the union | 8,253 | 8,115 |

This is a structural analytic replacement, not a claim about other D9 branches or every remaining reference. The analytic proof does not depend on the computer replay; the replay certifies exactly which original reference identities the proof adds.
