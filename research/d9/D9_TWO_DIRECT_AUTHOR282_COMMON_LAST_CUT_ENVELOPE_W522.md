# D9 author node 282: common last-cut envelope before mark 7

**Grade:** finite grouped proof for the stated subdomain, not a pure analytic promotion or a new certificate-index row. This covers varying cumulative exterior supports, not just repeated supports, across the four first masks 3, 7, 11, and 15.

Let the marked predecessor masks be `(0,0,1,1,7,7,23,23,39,119)`, the incomparability bound be 9, and all exterior labels be above both roots 0 and 1. Use the original signed score `f=-7+9[4<3]+12[6<7]`. Fix one actual exterior order. Take the fence to be the first exterior label whose cumulative marked predecessor mask contains 511, if any. Assume all labels strictly before it omit mark 7, or all exterior labels omit 7 if there is no fence. The mask of a label is the union of each marked predecessor set up to that label in the fixed exterior order, including transitive marked predecessors. Cumulative masks give exactly the constraints on insertion cuts in that order.

Mark 7 has five internal incomparables, so there are at most four labels before the fence; an exterior preceding another exterior can never lie below a marked point, since the marked set is an ideal. The fence and subsequent exterior labels come after all marks 0 through 8. If mark 9 lies before the fence or there is no fence, use all ten marks (L=10). Otherwise use the first nine marks (L=9), with the number of genuine late-9 gaps as a nonnegative common factor. It is the number of exterior gaps at or after the fence preceding the first true tester of 9; impossible late-9 sectors have factor zero. In this sector the retained masks cannot test 9. The removed suffix is otherwise forced, preserving the original extension count.

In the sector with mark 3 before the first exterior, incorporate 3 into each retained mask, starting at mask 11 or 15; use g=0. Otherwise the first exterior has true mask g=3 or 7. Mark 3 has eight internal incomparables; every subsequent exterior must be above 3. Remove just this first exterior from the retained list and count its legal gaps before 3 by multiplying the marked word's score by `(rank(3)-max(rank(0),rank(1),rank(2) if g=7))_+`. There can be no collision with later exteriors because they all follow 3. For g=7 all remaining cumulative masks contain 2. The retained length n is at most four for g=0, three otherwise.

The remaining cumulative masks are down-sets containing 0, 1, 3 and omitting 7, thus in `11,15,31,47,63,95,127,303,319,383,639,895` with the exclusions above. For a marked word w and cumulative support chain M, let r_i be the latest marked rank in M_i. Define `D_0(k)=1` and `D_i(k)=D_i(k-1)+[r_i<=k]D_(i-1)(k)` for k>=3 and i>=1, initialized by `D_i(2)=0`. For fixed final cut k, the signed contribution of this word is its (possibly gap-weighted) score times `[r_n<=k]D_(n-1)(k)`. This enumerates weakly ordered cuts with the original exterior order on ties. The recursion sums the earlier cuts **before** relaxing the support chain. At each k take the minimum over admissible chains and sum those minima. The actual chain is fixed across all cuts, so this remains a lower bound; minimizing separately for each full cut tuple loses substantially more information.

| L | g | n=0 | n=1 | n=2 | n=3 | n=4 |
|---|---|---:|---:|---:|---:|---:|
| 9 | 0 | — | 4884 | 5910 | 7358 | 7872 |
| 9 | 3 | 10286 | 14020 | 17964 | 21861 | — |
| 9 | 7 | 8946 | 12153 | 15480 | 18801 | — |
| 10 | 0 | — | 23653 | 30835 | 38017 | 45199 |
| 10 | 3 | 35303 | 44051 | 52799 | 61547 | — |
| 10 | 7 | 30795 | 38193 | 45591 | 52989 | — |

For the previously thin sector (L=9,g=0,n=4), the seven terms at k=3 through 9 are `(-60,-340,-736,-778,-366,1782,8370)`. Early debt 2280 is paid by later reserve 10152: floor +7872 **without** any split on whether the second exterior tests mark 5. There are 246 admissible support chains in this finite check. For comparison, moving the minimum inside the earlier cut sum gives −5730 unsplit; that failure of the weaker bound is not a negative real exterior score.

### Reproduction

1. Generate the marked words by taking any next element with predecessors already present (460 words at L=9; 1040 at L=10).
2. Generate inclusion chains from the listed masks allowing repeated masks. For g=0 force the first mask to 11 or 15; for g=7 retain masks containing 2. For L=9 discard masks containing 9.
3. For each chain and word compute the recursion and add the actual signed word weight to the rank bins. Minimize the total within each rank bin over chains and add the minima. For n=0 simply add the gap-weighted scores.
4. Four actual changing-mask controls were replayed by subset DP with true exterior order, retaining all exterior labels and original signed increments:

| Cumulative masks | Width | Maximum incomparability | Extensions | Raw score |
|---|---:|---:|---:|---:|
| 11,31,63,127,511 | 4 | 9 | 88566 | 312831 |
| 11,47,63,319,511 | 4 | 9 | 71606 | 214894 |
| 3,11,31,319,511 | 5 | 9 | 164159 | 678661 |
| 7,15,47,303,511 | 5 | 9 | 132509 | 579661 |

The rank-bin signs still rely on finite marked-word and support-chain arithmetic. A symbolic proof of the late reserve would be useful, but regimes testing 7 before the fence also remain outside this common envelope. Neither the node's 36 analytic / 4 finite status nor any original source tally changes.
