# Width five #231 r1: true inside-\(K\) completion

Keep the [fixed native first reference and signed score](./D9_W5_NATIVE_231_R1_ABOVE4_LATE_MARK_PAPER_ROOMS.md) \(S=3([21]+2[32]+2[43]+[54]+[65])-7\), original mode 0, core last mask 79. Fix a real exterior tape with first exterior point in the native \(K=P\setminus U(4)\). The same [pinned eligible-mask rule](./D9_W5_NATIVE_232_233_FULL_DISTINCT_RELEASE_PAPER_2026-12-10.md) applies with actual 79 instead of 109/111: the first actual exterior in \(K\), if it required none of \(6,7,8\), would be eligible instead of 8 with mask at most 63. If it requires 8 it also requires 6. Thus at least one of actual 6 and 7 is early. Retain genuine \(h_4\le2,\ h_8\le6\) from their marked degrees. The two returned roofs have the true common predecessors \(0,1,2,3\), with different additional predecessors 5 and 6, respectively. They are not relabeled.

Take actual 4-early words as one disjoint group: requiring \(4<e_1\) physically gives this exact subset and changes no literal orders within it. The [complete above-4 proof](./D9_W5_NATIVE_231_R1_FULL_ABOVE4_PAPER.md) uses actual capacities only after its entrance, so applies to this subset. Its strict reserve is not used below.

## Actual 4 late and actual 6 early

The true core forces \(0,2,3\) early. Hold actual 4 and the exterior (and actual 1's late position if it is late). Here \([43]=0\).

If 5 and 1 are late, keep actual 5 fixed as well. The two early stem orders \(0236,0326\) give the exact paired score \(4+6q\), \(q=[5<4]\). The true return releases do not distinguish them: 7 starts after later of 1,5, and 8 after 1. Thus their common true mass yields a nonnegative accounting.

If 5 is late and 1 early, the same two actual early stems allow five true early slots for 1. The paired unweighted score summed over these slots is \(5+30q\); the slot with 1 after 6 contributes \(4+6q\), leaving \(1+24q\) in the other slots. In the final-1 position, 8 starts after 1; in the other positions it gains exactly one private actual early hole, after 6. Actual 7 starts after late 5, so the earlier extra hole is not shared. Both coefficients are nonnegative. This pays all true late-5 positions separately without any move of actual late 4 or 5.

If 5 is early and 1 late, the five legal stem orders \(02536,02356,02365,03256,03265\) all have the same true return releases after actual late 1. Their score is \(-1+6[32]+3[65]\) per order, with total \(13\), so the net is nonnegative.

If both 5 and 1 are early, use these same five stems, inserting actual 1 in its six early places. Let \(u,v\) count eligible actual early holes for 7 and 8 in the resulting stem, and let \(\ell_7,\ell_8\) and \(m\) be the genuine late interval sizes and late intersection size for those marks on the true held actual 4 and exterior. Those three numbers do not change with the early shuffles. The raw \(S\) here is \(3([21]+2[32]+1+[65])-7\). For each stem the four signed sums \(S,Su,Sv,S(uv+\min(u,v))\) are:
\[
\begin{array}{c|rrrr}
02536&-12&-23&-12&-35\\
02356&-12&-23&-12&-35\\
02365&6&6&10&16\\
03256&21&37&21&58\\
03265&39&39&70&109\\\hline
&42&36&77&113
\end{array}
\]
These follow by summing the six literal early 1 slots and the true after-release cardinalities \(u,v\); each shared hole has both distinct orders. The full signed mass is
\[
 42(\ell_7\ell_8+m)+36\ell_8+77\ell_7+113.
\]
In particular the genuine subaccount where 7 is early and 8 late supplies \(36\ell_8\); this is disjoint from both early and from late 7. We may reserve its first \(B=h_8\) actual later 8 holes, one per real exterior gap before 8's cutoff. The possible additional physical hole split by held 4 is not needed.

## Actual 4 late and actual 6 late

Actual 7 must then be early by the source gate, forcing true \(0,1,2,3,5\) early. Actual 8 is late because it follows 6. Hold the genuine exterior and actual late 4 slot. The early stems are \(0253,0235,0325\) with actual 1 in its five true places and with 7 appended after all five marks. The score is \(3([21]+2[32]+1)-7\). The three unweighted stem sums are \(-11,-11,16\), for a total of \(-6\) per real late pair of slots of 6 and 8. These marks must obey \(6<8\), not be treated as two unlinked choices.

Ignoring the 6 cutoff only increases the bound on the number of late pairs. For a single true 6 slot in each exterior gap \(k\le B\), there are \(B-k+1\) baseline 8 slots after it. The held actual 4 can create at most one extra 6 slot, contributing at most \(B\) baseline completions. An extra 8 slot around 4 is possible only for a real 6 slot before 4, with \(g_4\le B\). There are at most \(g_4\le2\) such real 6 slots, and at most \(B\) for this count. Thus the number of pairs is no more than
\[
 B(B+1)/2+2B \ \le\ (11/2)B.
\]
When \(B=0\), this case has no words. Otherwise the charge is at most \(33B\). Pay it **once**, at the same held actual 4 and exterior, from the genuine early-6, early-5, early-1 block with actual 7 early and 8 late. This is the particular \(36B\) reserve already isolated above, and its physical premises do hold: the early move of 6 preserves all predecessors, actual 7 is still early, and the real cutoff of 8 permits the same late gaps. The repayment leaves at least \(3B>0\); the remaining early-6 accounts are all nonnegative and no 4-early word is needed.

This closes the true inside-\(K\) entrance on paper. Together with the separate above-4 proof it resolves **the entire original #231 r1**. The two fixed references of native #231 are now proved, with genuinely different original scores and distinct proof accounts. This is a local native-row result, not an ambient width-five coverage fraction.
