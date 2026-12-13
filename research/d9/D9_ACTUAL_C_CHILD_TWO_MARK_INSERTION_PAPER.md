# A genuine two-mark insertion theorem: a c-daughter makes c<d exceed one third

Let P be a finite poset. Write D(u) for its complete set of strict predecessors. Suppose that \(a,b,c,d,z\) are distinct, \(b,c\) are minimal, \(a<d\), \(b\parallel a,d,c,z\), and \(D(z)=\{c\}\) or \(\{a,c\}\). Assume that the incomparability degrees of \(b,c,z\) are at most 9. Then, in the full uniform linear-extension law,
\[
\Pr(c\prec d)>1/3.
\]
In particular this excludes any fixed strict-majority reference with \(d\prec_T c\). The source projection \(a,b,d,c,e\) is one such reference; its \(e\) is a different retained label, not \(z\). No additional shape, width, or cutoff condition on the other points is used. In the private case \(D(z)=\{c\}\), the hypothesis on b is not needed at all.

## Exact two-mark insertion

Remove c,z, keep **all** other names, and fix an actual complete linear extension of its induced poset. Let C,Z be the last allowed slots of c,z, numbered by the number of retained names preceding the slot; if there is no retained successor, use the final slot. Because \(c<z\), every retained z-successor is a retained c-successor, and \(C\le Z\). Every retained name before the cap of c is a genuine c-incomparable, so \(C\le9\). If \(k=0\) in the private case, or \(k=\operatorname{rank}(a)\) in the shared case, the exact legal pairs of slots are
\[
0\le i\le C,\qquad\max(i,k)\le j\le Z .
\]
There is exactly one genuine order in an equal slot, since \(c<z\). In the private case \(Z\le9\); in the shared case \(Z\le10\), since at most one of the retained names up to the cap can be a predecessor (the genuine a). These statements apply equally to the final slot when no successor exists. The same true inner count weights each outer word; there is no use of equal weight of the outer words.

If the retained rank of d is r, it is at least 2 since a is retained. The favorable pairs for the fixed event \(c\prec d\) are exactly those with \(i<r\). At fixed i the true weight is \(Z+1-\max(i,k)\). Let M be the total pair count and N the favorable count.

## The private daughter

If \(C=0\) all completions are favorable. Otherwise, \(N\ge2Z+1\) from the first two slots, and \(M\le(Z+1)(Z+2)/2\). Since \(1\le Z\le9\), the ratio is at least \(19/55>1/3\); equivalently the numerator \(3N-M\) is at least \((-Z^2+9Z+4)/2>0\). This argument applies on each true retained word.

## The shared daughter: locate the only possible debt

Here \(k\ge1\) and \(r\ge k+1\). If \(C<r\) all pairs are favorable. Otherwise, for \(k\ge2\) the first \(k+1\) slots carry at least a fraction \(2(k+1)/(Z+k+2)\ge3/7>1/3\): this follows by taking the maximal true tail \(C=Z\) in the exact weights. If \(k=1,r\ge3\), the first three slots have weight \(3Z-1\) and the full mass is at most \(Z(Z+3)/2\); the sign is strictly positive for \(2\le Z\le10\) by the concavity of \(3(3Z-1)-Z(Z+3)/2\) and its endpoint values.

Thus only \(r=2\) and \(k=1\) may produce a debt. The retained word then begins a,d. Where \(C\ge2\) the favorable mass is \(2Z\). For \(Z\le9\), the worst \(C=Z\) yields \(3N-M\ge Z(9-Z)/2\ge0\). For \(Z=10\), the worst possible legal C values are as follows:
- At \(C=9\), \(M=64\), hence \(3N-M=-4\).
- At \(C=8\), \(M=62\), hence \(3N-M=-2\).
- At \(C\le7\), \(M\le59\), hence \(3N-M\ge1\) when \(C\ge2\); smaller C is all favorable.

This is one closed formula over all actual slots, not a scan of actual exteriors or poset types.

## Real b-insertions pay in the same group of extensions

Now group the true retained words by the **complete** word after also deleting b. The allowed insertions of the minimal b in that word are exactly \(h=0,\ldots,H\), stopping at its first genuine successor (or the final slot if none). As b is incomparable with both c and z, write \(C',Z'\) for their caps in the b-deleted retained word. Then
\[
C_h=C'+[h\le C'],\qquad Z_h=Z'+[h\le Z'].
\]
This is also valid for genuine final slots. In these reduced words \(C'\le8,Z'\le9\), since b already uses one genuine incomparable at both names. Similarly \(H\le7\), since c and z, both b-incomparable, have been deleted. No legal b insertions are omitted.

If a group contains a negative row, its reduced word **actually starts a,d**, that row has \(h\ge2\), and \(Z'=9,\,C'\in\{7,8\}\). As \(b\parallel a,d\), both early inserts \(h=0,1\) are legal. Both give \(Z_h=10,C_h=C'+1\le9,r=3\). For \(h=0\), the ranks of a,d are 2,3; the favorable count is 27 and the total at most 62, so the margin is at least 19. For \(h=1\), those ranks are 1,3; the favorable count is 29 and total at most 64, so the margin is at least 23. There are at most six other potentially negative slots \(h=2,\ldots,7\), with maximum debt 4 each. Thus the full group has \(3N-M\ge42-24=18>0\). These are distinct assignments of b to true slots in the same retained word; neither completion families nor any reservoir are counted twice.

If a group contains no negative row, the insert \(h=0\) is always valid. It raises the retained rank of d to at least 3 because a was already present and below d. Hence this row is strictly positive by the earlier formulas, and the entire group is positive. This proves the theorem in the full original law.

## Exact EC2 applicability

In the original double-private W5 Three-minima middle-c entry, a,b,c are the three true minima, \(D(d)=D(e)=\{a\}\), the fixed reference projection is \(a,b,d,c,e\), and except for d,e there are two actual b/ab children missing c. In the (2,1) subfamily there is one actual c/ac child z missing b, so \(D(z)=\{c\}\) or \(\{a,c\}\), and \(b\parallel a,d,c,z\) holds in the full P. Later nodes may lie in any permitted upper geometry; they remain entirely in the retained original word. Thus the mathematical gate covers the whole (2,1) source branch, with the one fixed inverse \(c\prec d\), not merely a shared-cutoff subbranch. The opposite (2,0) family has no such actual child and is not covered. Source-key credit remains a separate check.


## Complete original width-five source join

The full original second-layer gate with two actual b/ab daughters missing c, one c/ac daughter z missing b, and two real a-only children has 240 normalized obligations / 840 original aliases on the fixed projection `abdce`. All have the real hypotheses above and permit every actual upper continuation. After removing 76 / 224 already settled by the earlier genuine four-antichain proof, the independent source replay verifies **164 new complete keys / 616 aliases**, with no partial alias or overlap with the prior paper and structured unions. Key / alias SHA-256: `7ab118787770a9be29c7855f403cab91d805cc4e84c2bc2c596f7d6a51bb5c1e` / `afd8756e2884ee66f9a4b138f00bc606fb1b38e34644dba6aff615fd2bb575d4`. The representative original record is type 96, literal `01324567`. The remaining EC2 (2,0) family has no actual c-side child and remains outside this proof.
