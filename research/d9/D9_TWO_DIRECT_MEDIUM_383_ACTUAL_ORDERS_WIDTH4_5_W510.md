# Medium gates and gate383 in D9 widths four and five

Let a finite poset have width four or five and maximum incomparability degree at most nine. Suppose it contains an ideal Q on labelled marks 0 through 10 with strict predecessor masks

```text
(0,0,1,1,7,7,23,39,119,503,503).
```

Bit i denotes mark i. The **gate** of an exterior point is its exact set of marked strict predecessors. Assume the exterior consists of a possibly empty prefix of gate13 or gate15 points, each truly below every remaining exterior point, followed by at least one medium point (gate191 or gate255) and zero or more gate383 points. There are no other exterior points. We do not assume either group of later points is a chain.

| Gate | Marked predecessors |
|---|---|
| 13 | 0, 2, 3 |
| 15 | 0, 1, 2, 3 |
| 191 | 0, 1, 2, 3, 4, 5, 7 |
| 255 | 0, 1, 2, 3, 4, 5, 6, 7 |
| 383 | 0, 1, 2, 3, 4, 5, 6, 8 |

**Theorem.** In this family the original bank satisfies
```text
2 Pr(2 < 1) + Pr(5 < 4) > 1
```
under the uniform measure on labelled linear extensions. In fact the strict inequality holds conditional on each actual exterior order. The statement does not cover other gates, a missing medium group, or the full original reference without these hypotheses.

## Original exterior and root weights

Each medium point is incomparable to each gate383 point: their marked predecessor sets are incomparable, since the former includes 7 but not 8 and the latter includes 8 but not 7. Mark 9 is internally incomparable with two marked points, and with every exterior point (none requires 9, and Q is an ideal). Thus there are at most seven exterior points in the given degree-nine parent. At width five the medium points need not be a chain.

Fix a **genuine labelled linear extension E of the induced exterior poset**. An exterior cut counts how many body labels (marks 4 through 10) occur before the specified exterior label. Equal cuts keep the original label order in E. We work with every complete actual cut vector and each of the two labelled terminal orders on marks 9 and 10 separately. Define the signed integer of an original word by

```text
raw = 3(2[2 < 1] + [5 < 4] − 1).
```

First stage the actual words with 1 before the first outsider. Every allowed first outsider requires 2. Thus an excluded original word has 2 before 1 and raw at least 3. It suffices to show positivity in the staged words and then restore the excluded true words.

At fixed literal body order and complete cut vector, let s be the first exterior cut. Roots 0, 1 and 2 precede the body and, in this stage, the first outsider. Their orders 012, 021 and 102 allow respectively s+3, s+3 and s+2 genuine insertions of root 3, which must follow 0 and precede first outside. Only 021 hits 2 < 1. Thus the original counts for each eligible labelled body are N = 3s+8 and H21 = s+3. A body with 4 < 5 contributes raw −3s−6; one with 5 < 4 contributes 6s+18. This retains the full root multiplicity on the body comparison.

## Case I: first medium before first gate383, or no gate383

Let j be the cut of the first medium. Let v be the cut of the first actual 255 point, or infinity if there is none. Write ri for body rank of mark i. The medium requirements are exactly
```text
max(r4,r5) ≤ j, r7 ≤ j,     r6 ≤ v,     j ≤ v.
```
Indeed all actual mediums require 4, 5 and 7, and only the first actual 255 can add a new medium deadline for 6. This uses the true E, not a claimed order among medium markers. If there is a gate383, then because the first medium has already waited for 7, the first gate383, which waits for 4, 5, 6 and 8, must have cut at least five. All later gate383 points likewise have cut at least five. They do not further filter a five-prefix order once those actual cuts are fixed. If gate383 is absent, the displayed medium inequalities are already the entire set of body deadlines; in particular there is no exterior deadline for 8, 9, or 10.

Use the three original five-prefix pairs
```text
45678 ↔ 54678       (r6,r7)=(3,4)
45687 ↔ 54687       (r6,r7)=(3,5)
45768 ↔ 54768       (r6,r7)=(4,3).
```
They preserve max(r4,r5)=2 and the exact ranks of 6 and 7. Hence both members of each pair are legal or neither is, for the full actual cut vector and terminal orientation. An admitted pair has stock 3s+12. The extra adverse 46578 requires j≥4 and can use the first pair. The extra adverse 46587 requires j≥5 and can use the second. As v≥j in both cases, the indicated pair is actually eligible. Pay each adverse word once from its own reserve, leaving +6. The remaining unpaired 57468 is favourable. Thus every nonempty fixed-cut group has positive raw.

No repeated actual gate has been deleted: the later labels and their real cut places are still distinct. Their repeated prerequisites simply do not add extra independent rank inequalities after the earliest relevant gate.

## Case II: first gate383 before first medium

The first gate383 requires 4, 5, 6 and 8. The first medium then requires 7 as well, so all five body-prefix labels have occurred by that medium cut. Every subsequent exterior prerequisite on the body is already met. Before first medium, the other gate383 points simply repeat the same exact marked prerequisites.

If any such early gate383 has cut four, the permitted five-prefix orders are precisely
```text
45687, 46587, 54687.
```
Mark 7 is fifth, and the two adverse prefixes and one favourable yield raw
```text
2(−3s−6)+(6s+18) = 6
```
for each fixed actual full cut vector and labelled terminal order. Several exterior points at cut four impose the same prerequisite set but keep their distinct labels and actual order. If no such cut occurs, all nine five-prefixes are permitted, with five adverse and four favourable; the net is 18s+84.

These two cases exhaust each genuine E. Sum real raw across cuts and terminal orders, restore actual late-1 words, and then sum across the actual exterior orders. No two orders are averaged with equal weight merely because their gate types match.

## A width-five nonchain physical control

Append the following transitive masks to Q, in label order p,A1,A2,B,C:
```text
(15,2239,2239,14591,2431).
```
The initial p is below all four later outsiders. The true 191 points A1 and A2 are incomparable, and each is below the true 255 point B. C has gate383 and is incomparable with all three medium points. The actual degrees in label order are
```text
(1,3,2,9,4,4,6,6,6,7,7,7,6,6,4,6).
```
The antichain {9,10,A1,A2,C} and the chain cover (0,2,4,6,8,9), (1,5,7,10), (3,p,A1,B), singleton A2, singleton C show width exactly five.

The eight genuine labelled E are listed below, not all permutations of four labels. The counts keep B's actual requirement of 6.

| Order after p | Original words | Hits 2 < 1 | Hits 5 < 4 | Original raw |
|---|---:|---:|---:|---:|
| A1 A2 B C | 52332 | 18624 | 26012 | 32784 |
| A2 A1 B C | 52332 | 18624 | 26012 | 32784 |
| A1 A2 C B | 48012 | 17076 | 23552 | 29076 |
| A2 A1 C B | 48012 | 17076 | 23552 | 29076 |
| A1 C A2 B | 39372 | 13980 | 18632 | 21660 |
| A2 C A1 B | 39372 | 13980 | 18632 | 21660 |
| C A1 A2 B | 32172 | 11400 | 13832 | 13380 |
| C A2 A1 B | 32172 | 11400 | 13832 | 13380 |

For reproduction, grow labelled ideals by appending only an eligible label using the given masks and the indicated true exterior order. Propagate the path count and add it to a hit total when the first label of that comparison appears while its second label is absent. The final raw is 3(2H21+H54−N). The equality of certain labelled rows is not a premise of the proof.

## Medium-only controls

With gate383 omitted, appending `(15,2239,2303)` produces a true width-four parent of degree nine. The two genuine orders of the 191 and 255 points give `(N,H21,H54,raw)` equal to `(16530,5862,7800,8982)` and `(15330,5430,7000,7590)`. Appending `(15,2239,2239,2303)` instead produces width five with three genuinely incomparable medium points. The positions of the single 255 among the two 191 points give raw +14,118, +17,598, and +18,990, respectively, counted in each of the two labelled 191 orders. There is no need to posit any missing high gate in these witnesses.
