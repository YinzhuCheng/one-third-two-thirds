# Two medium gates and a chain of gate383: all exterior shuffles in width four

Let `P` be a finite poset of width four whose incomparability graph has maximum degree at most nine. Suppose it contains an ideal `Q` with marked labels 0 through 10 and strict predecessor masks

```text
(0,0,1,1,7,7,23,39,119,503,503).
```

Bit `i` denotes marked label `i`. The **gate** of an exterior point is its exact set of marked strict predecessors, written as a mask. The exterior is required to consist of:

- a possibly empty prefix poset with gates 13 or 15, every point of which is strictly below every remaining exterior point;
- exactly two medium points, `A` of gate 191 and `B` of gate 255;
- (k ≥ 1) points of gate 383, denoted by `C` points.

The marked predecessors for these gates are:

| Gate | Marked predecessors |
|---|---|
| 13 | 0, 2, 3 |
| 15 | 0, 1, 2, 3 |
| 191 | 0, 1, 2, 3, 4, 5, 7 |
| 255 | 0, 1, 2, 3, 4, 5, 6, 7 |
| 383 | 0, 1, 2, 3, 4, 5, 6, 8 |

**Theorem.** Under these hypotheses, the original comparison bank satisfies

```text
2 Pr(2 < 1) + Pr(5 < 4) > 1.
```
It holds in each genuine exterior-order fibre. The comparison is for original uniformly weighted labelled words. No assertion is made for repeated medium points or for other exterior gates.

## Actual exterior structure

A medium point and a `C` point have incomparable marked predecessor sets: the former requires 7 but not 8, and the latter requires 8 but not 7. They are therefore incomparable in the actual parent. Neither terminal mark 9 nor 10 is comparable with any medium or `C` point. Also 9 and 10 are incomparable with one another.

If `A` and `B` were incomparable, they would form a five-antichain with any `C` point and marks 9 and 10. Thus they are comparable; the strict marked predecessor sets force `A<B`, not the reverse. Similarly any two incomparable `C` points would form a five-antichain with (A,9,10). Hence the `C` points are a true chain. After any real extension of the prefix, the possible exterior orders are precisely the shuffles of the true chain `A<B` and the true `C`-chain.

The degree assumption is on the original ambient. For example, mark 7 has four marked incomparable neighbours and misses both the prefix and all `C` points, so the prefix size plus `k` is at most five. We do not impose a degree bound on any auxiliary description of a fixed exterior order.

## Original root multiplicities

Fix a literal actual exterior order `E`. Let the signed integer of each original full word `L` be
```text
raw(L) = 3(2[2<1]_L + [5<4]_L − 1).
```

First restrict to actual words with mark 1 before the first outsider. Any original word excluded by this restriction has (2<1), because the first true outsider already requires 2. It has raw at least 3, and can be restored after proving a strict positive sum on the restricted set.

Let the body be marks 4 through 10. Fix a literal body order and all exterior cuts, where a cut is the number of body marks before a specified exterior label. Equal cuts preserve the order of the actual labels in `E`. Let `s` be the first exterior cut. The three possible orders of roots 0, 1 and 2 are 012, 021 and 102. All three roots precede the body and, in the restricted words, the first outsider. Root 3 requires 0 and must precede the first outsider. It can be restored in respectively (s+3,s+3,s+2) positions. Only root order 021 contributes a hit to (2<1). Thus the true restoration counts at the fixed body and cuts are:

```text
N = 3s+8,   H21 = s+3.
```

For a body with (4<5), its original raw sum is (-3s-6); for a body with (5<4), it is (6s+18). In what follows we keep each of the two actual terminal orders on labelled marks 9 and 10 separately.

## Case 1: no C-point precedes B in the actual E

The order after the prefix is (A,B), then the entire `C`-chain. Let `j` and `v` be the real cuts of `A` and `B`. The exact medium restrictions on body ranks are
```text
max(r4,r5) ≤ j, r7 ≤ j,     r6 ≤ v,     j ≤ v.
```
In particular the true 6 deadline at `B` is not discarded. Every later `C` point appears after all five body-prefix labels 4 through 8: the medium `A` has already waited for 7, and `C` needs 4, 5, 6 and 8. Each such `C` therefore has a real cut of at least five and imposes no extra filter on the order of the five-prefix.

At the fixed cuts and fixed terminal order, use the literal body-prefix pairs
```text
45678 ↔ 54678
45687 ↔ 54687
45768 ↔ 54768.
```
Each preserves (max(r_4,r_5)=2) and the exact ranks ((r_6,r_7)). The latter are respectively ((3,4),(3,5),(4,3)). Thus either both members of a pair are legal or neither is. Each admitted pair has net raw (3s+12).

If adverse 46578 is legal, its actual `j` is at least four and `v ≥ j`, so the first pair is present. If adverse 46587 is legal, `j` is at least five and the second pair is present. Charge each adverse leftover once to its indicated pair, leaving a stock of 6 in either case. The only other prefix, 57468, is favourable. Hence every nonempty actual cut group has strictly positive raw.

## Case 2: some C-point precedes B in the actual E

Before `B`, both `A` and at least one `C` have already occurred. Their requirements together force all marks 4 through 8 before `B`. Thus `B`'s own requirements are already met. At its actual position and cut, it can be described as an **effective extra gate383**: the extra marked conditions in that description already hold in every original word for this `E`. Its label and actual cut are retained. No true relation is added to the ambient, and no exterior word or placement is dropped.

We are left with exactly one operative medium gate `A` and the `C` cuts, including this effective cut.

- If `A` precedes every such cut, all `C` cuts are at least five. Use the same three pairs and two separate reserves as in Case 1, with `A`'s actual 4, 5, 7 cutoff; there is no independent remaining 6 deadline to impose.
- If some `C` precedes `A`, its gate requires 4, 5, 6 and 8, and `A` in turn requires 7. Thus `A` and every subsequent `C` have cut at least five. A genuine cut four among the earlier `C`'s permits precisely 45687, 46587 and 54687, with 7 fifth. Several labelled `C`'s at that cut repeat the same prerequisite set without changing their actual order. The sum is (2(-3s-6)+(6s+18)=6) per fixed full cut vector and original terminal order. If there is no cut four, all nine prefixes are legal, with five adverse and four favourable, for raw (18s+84>0).

This proves strict positivity for each actual cut group in both cases. Sum over the distinct cut vectors and terminal orders and then restore actual late-1 words. Finally sum over genuine `E`, without giving them equal weights.

## A width-four physical control with six distinct shuffles

Append to `Q` the following transitive predecessor masks, in label order (p,A,B,C_1,C_2):
```text
(15,2239,6399,2431,18815).
```
Here (p) is below all the later exterior points. The two late chains `A<B` and (C_1<C_2) are mutually incomparable across chains. The parent has maximum incomparability degree nine; its exact degree list in label order is
```text
(1,3,2,9,4,4,5,7,5,7,7,7,6,5,5,5).
```
The two marked chains (0,2,4,6,8,9) and (1,5,7,10), together with (3,p,A,B) and (C1,C2), cover the parent. The antichain {9,10,A,C1} shows that the width is exactly four.

| Actual order after p | Original words | Hits 2 < 1 | Hits 5 < 4 | Original raw |
|---|---:|---:|---:|---:|
| A B C1 C2 | 46212 | 16428 | 22352 | 26988 |
| A C1 B C2 | 39372 | 13980 | 18632 | 21660 |
| A C1 C2 B | 39372 | 13980 | 18632 | 21660 |
| C1 A B C2 | 32172 | 11400 | 13832 | 13380 |
| C1 A C2 B | 32172 | 11400 | 13832 | 13380 |
| C1 C2 A B | 34692 | 12300 | 14672 | 13740 |

To reproduce, grow labelled ideals using the given predecessor masks and fix the indicated exterior order. Accumulate the path count and add it to a comparison's hit total when its desired first label is appended while its second is still absent. At the full ideal evaluate `3(2 H21 + H54 − N)`. The example illustrates the different original fibre sizes; none of these enumerated signs is needed by the proof.
