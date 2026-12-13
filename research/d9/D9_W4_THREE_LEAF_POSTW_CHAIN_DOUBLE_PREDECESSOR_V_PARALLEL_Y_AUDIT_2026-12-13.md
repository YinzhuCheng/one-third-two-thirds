# Width four: the three-leaf entrance with v incomparable to y

## Scope and result

Let P have width four and maximum incomparability degree at most nine. Its two minimal elements are a,b and all others are above a. The named ideal (a,b,u,v,w,x,y) has full predecessor masks (0,0,1,1,1,7,39). For each exterior linear extension let C count the gaps before the first exterior successor of each named element, with the last gap used when no such successor exists. Every completion uses the same score

```
3[u before b] + 6[v before u] + 6[w before v] + 6[x before w] − 7.
```

The audited paper argument sums this score to at least 112 for every actual exterior order. The constant is attained by adjoining one maximum above all seven elements. With the separately audited v<y proof, this covers both parent types of the designated eleven-key three-leaf family. No arithmetic tensor geometry theorem or exhaustive sign check is needed.

## What changes when v is no longer below y

The width condition implies min(C_b,C_u,C_v,C_w)=0, since b,u,v,w form a four-element antichain. Split the original completions by whether b is in the first exterior gap. For that first gap, after separately counting placements of u beyond min(C_v,C_w), the remaining completion law is governed by nested initial segments of placement positions and the following extension formula. If U and W are the lengths allowed for u,w, and the segment for v is extended past W with U≤W, each further position of v increases the score by

```
(3 min(U,B) − U)(W+1) + 6 U max(W−X,0),
```

where B and X count positions before the fixed b and x in the same retained order. In this part v is after both u and w. There are U(W+1) completions: u is inserted first and creates one additional place for w. The condition u<x makes the count of w positions after x equal to max(W−X,0). This gives the displayed score without comparing two different completion measures. Both v/y orders within a common exterior gap remain in the formula.

The signed extension term is combined with the nested count before taking a lower bound. The proof shortens the u range by bounding successive differences, then uses two discrete-concavity reductions to bound the summed x and y prefixes. The last bounds follow by completing squares. For positive b gaps, use the remaining forced zero bound on u, v, or w. The proof uses separate nonnegative sums in those portions and never spends the first-gap reserve again. The insertion counts, boundary cases and polynomial identities were independently checked; finite calculations used for review are not proof dependencies.

## Original obligations

Five phase-0 mode-0 aliases, each representing a distinct normalized key:
* (34,0): reference `0123456`;
* (64,0), (70,0): reference `01234576`;
* (64,1), (70,1): reference `01234567`.

All four events oppose each original reference. The proof replaces the task of excluding that reference, not an assertion that the retired coefficients give the same value. These five keys and aliases are disjoint from the preceding paper set. They replace the last five structured finite proofs in the designated eleven-key family; they are not five additional keys outside that family.

* Normalized five-key SHA-256: `923f65810b8120f6fb7b7a942583d0b14d1a35db14640e09595e8e0eef6e400c`
* Five literal aliases SHA-256: `cd9abb11d9ff5145ba60091a727a90e3cfdb1c3d957d35d3c6f628efa05c2ef8`
* Updated three-leaf paper-key SHA-256: `8ac9edff0c48713f00e1e7a35c40a992450af989a8e083abf7dcc4314cf8594b`

The paper count becomes 79/153 in three_leaf (80 aliases), and 49,088/52,234 width-four formal obligations overall. This does not close the entire three_leaf bank; 74 of those obligations are still outside its verified paper set.
