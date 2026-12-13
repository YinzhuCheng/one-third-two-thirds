# Exact insertion into nested prefixes

Fix a retained linear extension of a finite poset. Insert a set of mutually incomparable named labels. Each label is allowed a prefix of the same list of consecutive gaps; all endpoints are true predecessor/successor bounds for this retained word. Count each legal relative order of labels sharing a gap separately.

**Total mass.** If the lengths in increasing order are (c_1\le\cdots\le c_m), the number of insertions is `product_k(c_k+k−1)`. Insert in this order. Each earlier candidate lies in a gap permitted to the new label, and adds one position, even when several share a gap. Conversely, deleting in reverse order reconstructs the insertion uniquely.

**A fixed signed comparison in the same mass.** Mark two labels with prefix lengths (p\le q), and arrange the remaining labels' lengths (c_1\le\cdots\le c_m). Then the number of insertions in which the shorter-prefix label is first, minus the number in which the longer-prefix label is first, is exactly

```
Σ_{i=1}^p Σ_{j=p+1}^q product_{k=1}^m
   (c_k + k − 1 + [i≤c_k] + [j≤c_k]).
```

When the two labels both occupy the shorter prefix, exchange just their names at their places in the completed word. This is legal, involutive, and pairs the two orientations, including both orders of shared-gap insertions. The only unpaired cases have the shorter label in gap i≤p and the longer in gap j>p, necessarily in that order. With these two locations fixed, the kth remaining label has c_k original slots, one extra slot for each marked label whose gap it can use, and k−1 slots added by already-inserted remaining labels. Reverse deletion again gives a bijection. This establishes both orientation counts by combining the difference with the same total mass.

The empty product gives the two-label order difference p(q−p). With one additional label of length t the double sum reduces to (q−p)(pt+min(p,t))+p(min(q,t)−min(p,t)), as used in the [width-four double-root application](D9_W4_V_FIRST_MARKED_W_DOUBLE_PURE_ROOTS_28_PAPER_2026-12-13.md). These formulas are instances, not separate counting lemmas.

**Limit.** Incomparability and the common left endpoint are essential to the stated proof. This identity does not determine the sign of a larger fixed weighted combination in the original law, nor does it imply that either conditional or unconditional pair is balanced. Ordered chains and different left endpoints require their actual joint insertion constraints. Source coverage remains separate.
