# One medium exterior gate and several gates missing mark 7: all exterior orders

This note proves a strict comparison bound for a specified family of degree-nine posets. It covers **every actual exterior order** in that family, not just the two orders of a minimal example.

## Setting and statement

Let the finite poset have maximum incomparability degree at most nine and contain a labelled ideal Q on marks 0 through 10 with strict predecessor masks

```text
(0,0,1,1,7,7,23,39,119,503,503).
```

Bit i denotes mark i. The **gate** of an exterior point is its exact set of marked predecessors. Suppose the exterior consists of:

- a possibly empty set of points with gate 13 or 15, all truly below every remaining exterior point;
- one point e of gate 191 or 255;
- k ≥ 1 points of gate 383, with any induced order among those k points.

There are no other exterior points. The masks specify the following sets:

| Gate | Marked predecessors |
|---|---|
| 13 | 0, 2, 3 |
| 15 | 0, 1, 2, 3 |
| 191 | 0, 1, 2, 3, 4, 5, 7 |
| 255 | 0, 1, 2, 3, 4, 5, 6, 7 |
| 383 | 0, 1, 2, 3, 4, 5, 6, 8 |

For a uniform labelled linear extension of the original poset,
```text
2 Pr(2 < 1) + Pr(5 < 4) > 1.
```
In fact the inequality holds after conditioning on **each** genuine linear extension of the exterior poset. This is not a claim about the complete native reference outside the stated family. In particular the argument does not allow a second medium gate with a new marked deadline.

## Degree and width

Point e is incomparable with every gate383 point. Indeed, marked predecessor sets are monotone along actual comparabilities, whereas e requires 7 but not 8 and a gate383 point requires 8 but not 7.

Mark 7 is internally incomparable to 3, 4, 6 and 8. It is also incomparable with all a points in the initial exterior set and all k points of gate383. Incomparability here is genuine: a point missing 7 in its gate is not above it and, since Q is an ideal, cannot be below it. Thus a + k ≤ 5.

Marks 9 and 10 are mutually incomparable and incomparable with all of e and the gate383 points. Adjoining 9, 10 and e to an antichain of gate383 points gives the structural lower bound
```text
width(P) ≥ 3 + width(induced poset on the gate383 points).
```
Consequently, if the ambient width is four, the gate383 points must form a true chain. Even then, e may occur in any of the k+1 positions relative to that chain.

## Original weight and root counts

Fix a genuine labelled exterior order E. For an original full extension L write
```text
raw(L) = 3(2[2 < 1]_L + [5 < 4]_L − 1).
```
We add these integers over the original words before normalizing.

First keep only the actual words with mark 1 before the first outsider. This set is nonempty: all marked labels can precede the exterior. When subsequently restoring a word with late 1, the true first outsider already waits for mark 2, so 2 < 1 in that word and its original raw is at least 3. It is enough, therefore, to obtain strict positivity on the set with early 1.

Call marks 4 through 10 the body. Delete roots 0, 1, 2 and 3 for the purpose of specifying a literal body word and the complete exterior cut vector. An exterior cut records the number of body labels before the point. Equal cut values keep the specified labelled order E; they do not introduce a factorial. Let s be the first exterior cut, and fix one of the two actual terminal orders of 9 and 10.

Roots 0, 1 and 2 precede the first body mark and, in the retained words, the first outsider. Their possible orders are 012, 021 and 102. Root 3 requires 0 and must precede the first outsider. The three root orders thus give s+3, s+3 and s+2 possible placements for 3. Only 021 satisfies 2 < 1. The exact restoration counts for each eligible labelled body and complete cut vector are
```text
N = 3s+8,     H21 = s+3.
```
All restored words for a given body agree on 5 < 4. Consequently a body with 4 < 5 contributes original raw −3s−6; a body with 5 < 4 contributes 6s+18. The count N is retained in the contribution of this second comparison.

## Case I: the medium gate precedes all gate383 points in E

After e has appeared, mark 7 has already occurred. Thus every later gate383 must be at a cut of at least five: in addition to the real prerequisite 7 already supplied along this particular E, its own gate requires 4, 5, 6 and 8. This is a consequence within the fixed order, not a new ambient relation.

At e we still enforce its actual requirements on 4, 5 and 7, and also on 6 if its gate is 255. For a body-prefix word on marks 4 through 8, write ri for the rank of i in that prefix. Pair the following literal prefixes:
```text
45678  ↔  54678       (r6,r7)=(3,4)
45687  ↔  54687       (r6,r7)=(3,5)
45768  ↔  54768       (r6,r7)=(4,3).
```
Each pair preserves max(r4,r5)=2 and both exact ranks of 6 and 7. Therefore both members meet exactly the same constraints in the current actual cut vector. Each available pair gives net raw 3s+12.

The remaining adverse bodies are 46578 and 46587. If the first is eligible, e's actual cut must be at least four, so the first pair is eligible. If the second is eligible, e's cut must be at least five, so the second pair is eligible. The corresponding pair pays its own adverse leftover of size 3s+6, leaving 6. These payments use distinct pairs. The last unpaired prefix 57468 is favourable. Every nonempty fixed cut group is therefore strictly positive; the two terminal orders are included separately.

## Case II: at least one gate383 point precedes the medium gate in E

The first gate383 requires 4, 5, 6 and 8. Once e has also appeared, its real prerequisite 7 guarantees that all five marks 4 through 8 have occurred. In particular e and every later gate383 are at cuts of at least five.

If any earlier gate383 has cut four, the permitted five-prefixes are exactly
```text
45687, 46587, 54687.
```
They are the orders of 4, 5, 6 and 8 respecting the true body relations, followed by 7. Further gate383 points at cut four require that very same set, not a different restriction, and their different labels remain in the actual order E. There are two adverse prefixes and one favourable, so their original net raw at the fixed full cut vector and fixed labelled terminal order is
```text
2(−3s−6) + (6s+18) = 6.
```

If no gate383 has cut four, both the medium and all gate383 cuts are at least five; all nine body prefixes are eligible. Five are adverse and four favourable, giving raw 18s+84. Thus this case likewise signs every nonempty fixed cut group.

The two cases exhaust actual E. Sum over their real cut groups and over both literal terminal orders, then restore the true late-1 words as above. Summing over E retains the different fibre sizes and proves the stated original inequality. No comparison between distinct exterior-order weights is required.

## A physical width-four control with five exterior orders

Append these transitive predecessor masks to Q, in order:
```text
(15,2239,2431,10623,27007,59775).
```
The first point is a true gate15 point below all others. The next point is the medium gate191, incomparable with the remaining four true gate383 points, which form a chain. The incomparability degrees are
```text
(1,3,2,9,4,4,5,9,4,8,8,7,8,4,4,4).
```
The marked chains (0,2,4,6,8,9) and (1,5,7,10), the chain consisting of 3 followed by the initial outsider and the gate383 chain, and the singleton medium point cover the parent by four chains. Marks 9 and 10, the medium point, and any gate383 point form a four-element antichain, so the width is exactly four.

| Number of gate383 points before the medium point | Original extensions | Hits 2 < 1 | Hits 5 < 4 | Original raw |
|---|---:|---:|---:|---:|
| 0 | 55584 | 19746 | 26404 | 30936 |
| 1 | 44784 | 15876 | 19204 | 18516 |
| 2 | 48984 | 17376 | 20604 | 19116 |
| 3 | 51504 | 18276 | 21444 | 19476 |
| 4 | 52764 | 18726 | 21864 | 19656 |

The counts can be reproduced by growing ideals of the labelled parent: append any label whose predecessor mask is already contained in the ideal, and enforce the indicated exterior order. Accumulate the number of paths and, when the first label of a scored comparison is appended while its second is absent, add the current path count to that comparison's hit total. At the final ideal compute 3(2H21+H54−N). These counts illustrate that actual E have unequal masses; the positivity proof does not depend on the computation.
