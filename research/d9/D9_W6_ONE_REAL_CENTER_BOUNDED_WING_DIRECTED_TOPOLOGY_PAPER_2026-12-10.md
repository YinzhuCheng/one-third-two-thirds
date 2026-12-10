# Width six: one real center and actual wing depths at most two

## Common paper guard

Take one genuine \(00\); all five other actual windows belong to \(01,02,10,11,12,20,21,22\). Preserve all six real lengths and the original fixed path with weights \((5,6,6,6,5)\). The actual \(00\) forces the separated exterior. Then
\[
\frac{H}{Z}\le\frac{1427}{153}=\frac{28}{3}-\frac1{153}.
\]
The score proof does not restrict the number of depth-three mixed windows.

Write \(M_{ij}/Z=d_i-d_j+E_{ij}\), where \(d_i\) is the signed left-minus-right probability relative to the actual center. Use the exact same-law estimates in the [true pair charges](./D9_W6_ONE_REAL_CENTER_ONE_MIXED_DEPTH_PAPER_2026-12-10.md) and [signed mixed-pair charges](./D9_W6_ONE_REAL_CENTER_TWO_BALANCED_DEEP_MIXED_PAPER_2026-12-10.md). These give \(|d_i|\le1/2\), zero residue on a true center edge, and directed residue at most \(2/9\). An incidence with an actual 10, 01 or 11 costs at most \(3/17\). Equal window types give signed zero by exchange. The other three factors in a pair charge can be **any actual window lengths on the common center**, not arbitrary nonnegative functions. A genuine \(c+g\) split makes each cofactor factor constant if it includes the outside slot \(g\), or nondecreasing in \(c\) otherwise. This is the beta transfer required for the pair charge; no shallow cofactor hypothesis or change of denominator is used. The case with both actual pure depth-two wings is already covered by the [two-pure-wing guard](./D9_W6_SINGLE_REAL_CENTER_BOTH_PURE_EXTREMES_PAPER_2026-12-10.md).

With the center at an endpoint or next to one, the potential and residual bounds are respectively \(7/2+23(2/9)=155/18\) and \(11/2+17(2/9)=167/18\). Otherwise the center leaves true segments of sizes two and three. They have combined edge weight 16; the potential costs at most 6. One actual edge at price \(3/17\) suffices, because its weight is at least 5 and
\[
6+16(2/9)-5(2/9-3/17)=1427/153.
\]
If there is a shallow label, it has an actual noncentral neighbor. Otherwise, without both pure wings, reflect the whole problem and reverse the same path if necessary so the only possible pure type is 20.

Call a direction expensive if the existing pair bounds do not certify price \(\le3/17\). Among the remaining types its only possibilities are
\[
12\longrightarrow21,\qquad12\longrightarrow20,\qquad22\longrightarrow20.
\]
Indeed \(21\to12\le1/8\), \(20\to12\le1/11\), \(20\to22\le0\), \(20\) with \(21\) and \(22\) with \(12\) or \(21\) have absolute residue at most \(1/7\), and repeated types give zero. All expensive edges go from \(\{12,22\}\) to the disjoint set \(\{21,20\}\). The two actual edges of the three-label segment therefore cannot both be expensive. The common bound follows without a proof-bearing key or path scan.

## Reusable mechanism and native credit

More generally, after removing genuine zero-residue anchors from a fixed path, suppose all residual upper prices are at most \(A\). If the graph of directions not certified at price \(B<A\) has no simple directed path of \(r\) edges, any \(r\) consecutive actual edges of a retained segment contain a cheap one. Each disjoint such block saves at least \((A-B)\) times its smallest actual edge weight. The prices, edge weights and potential come from one common law. The above application uses \(r=2\), and accounts for the earlier one- and two-high cases with the same guard.

For **new** credit, restrict to at least three actual high types among 12, 21 and 22. At q4444, adjacent D9 capacities permit only the high multisets \((12,12,21)\), \((12,21,21)\), \((12,21,22)\), \((12,12,21,21)\). Each of the first three has 15 choices of two lows; subtract the actual \((02,20)\) pair already in the both-wing guard in each. The last has 5 single lows: \(3(15-1)+5=47\).

An independent capacity/cut reconstruction of the frozen 15,626 window multisets and 48,120 retained keys found all 47 in the original directory and none in the old 1,130 paper buckets. For the intervening additions, these keys have exactly one actual center, at least three high labels, no \(30,40,03,04,31,13\), and not both actual deep pure wings. This excludes the multi-center, both-pure-wing, single-/double-high, C02 and true-shoulder credits. The new keys are not fixed paths or local comparison witnesses. Wider true wings and no-center keys stay at their prior grade.
