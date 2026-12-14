# C77 in width five: the original six reversals for cid499/r1 and r7

Fix the true phase-0 mode-0 entrance with nine-point lower ideal of complete masks
$(0,0,1,1,7,7,7,23,39)$ and the least complete topological mask word in $K_v=P\setminus U_{\rm strict}(v)$ with the first four names fixed. Preserve the original two minima, the sole $b$-private point and all other original hypotheses; a mode-0 prefix need not exhaust $K_v$. On the uniform law of the original $P$, set $\delta(ij)=3N(i\prec j)-Z$. Then on each true exterior word the original r1 score
$$3\delta(21)+\delta(43)+2\delta(54)+3\delta(65)+2\delta(76)+2\delta(87)$$
is positive, and the r7 score with events $21,53,45,64,86,78$ and the same weights is positive as well.

## The only new case

The [r1 short- and long-root and zero-cutoff arguments](D9_W4_NATIVE_498_R1_LONG_ROOTS_AND_FULL_REFERENCE_2026-12-10.md) bound the original score on their genuine width-independent capacity ranges. The width-four first-point test used to cover the cases in which one of $h_3,h_6,h_7,h_8$ is zero, where $h_i$ is the last true exterior gap for name $i$. For an exterior word with all four positive, its first letter is in $K_v$ and has complete predecessors within $0,1,2,4,5$. A root-free letter precedes the first displayed child lexicographically. A letter with only root 4 gives a second 23 before 39. A letter with only root 5 gives a strictly smaller complete mask word after assigning physical roots $5,4,6$ to the three root positions, then taking physical 8 and the new letter as the first two children. The prefix is always extendible. Thus the first letter has mask 55, and $0,1,2,4,5$ are all forced into gap zero. This test is done before any relabeling.

## Signed insertion with two roots forced early

The remainder uses $h=h_6\le4$, $q=h_7,p=h_8\le5$, $t=h_3\le2$. The contributions with 3 in the zero gap are exactly the old both-roots-early restriction with $h_3=0$ (score at least 159). Fix a positive gap $s\le t$ for 3. With 6 not yet inserted, use the true $N$ holes for 6 and count $L_i$ of them before $i$. This includes both orders if a hole is split by 3. With $Q=6([5\prec4]+[8\prec7])-7$, summing the three possible orders of $012$ gives
$$3((Q+6)N+9L_5-6L_7), \qquad N\le 10.$$
Indeed $4\prec3$ throughout, and $2\prec1$ holds on exactly one of the three base orders. There are no new exterior predecessors of any marked label.

For 7 and 8 both late, fix their two true positions relative to 3. Sum both orders of the early roots. If the order is 78 the sum is $12N+81-36A$; in order 87 it is $48N+81-36A'$, where $A$ or $A'$ is the common $L_7$ after the two early root orders. When the 78 positions have gaps $k\le l\le q$, exchanging the tail names is allowed and gives a distinct true group, even if the gaps coincide. The sum is at least $162-12N\ge42$; any surplus 87 group is positive.

For a remaining 78 keep the exact position of 7 relative to 3. Now $k\le q<l\le p$, and $A\le \min(N,3+k+[3\prec7])$. Each such group's deficit is at most $24k+15$. If $s\le q$, there are at most $5-q$ positions for 8, since 3 cannot share this late gap with 8. Total deficit is at most $\max_{1\le q\le4}(5-q)(24q+15)=189$. If $s>q$, necessarily $s=2$ and $k=q=1$: then $A\le4$, each deficit is at most 15, and there are at most five placements including both names' orders in gap 2.

Use the group with 8 moved to gap zero, preserving the actual position of 7. Its three early roof orders $\{4,5,8\}$ give $\sum Q=9$, $\sum L_5=4$, $\sum L_7\le3N$, hence at least $27N+108\ge243$; it is paid out only once per actual position of 7. If 7 alone is early, the three roof orders on $\{4,5,7\}$ give $\sum Q=-15,\sum L_5=6,\sum L_7=8$, hence $9N+18>0$. When both are early, the six true roof orders give $\sum Q=-6,\sum L_5=10,\sum L_7=20$, hence $90(N-1)\ge450$. The all-early group has not been used as a donor. Thus the new case contributes at least $159+450t$ on each genuine exterior.

For r7, run the canonical test on the original labels, then exchange the entire two chains using $(4\ 5)(7\ 8)$ and transport all real incidence to their successors. This preserves the distribution of every marked comparison with its own renamed labels and the tied orders. It does not require the transported labeling to be canonical.

## Original-source receipt

Frozen 085, phase 0 and mode 0, cid499 (#498 zero-based). r1 literal 012345678, original entries `[[1,3],[4,1],[6,2],[9,3],[12,2],[16,2]]`; r7 literal 012354687, `[[1,3],[5,1],[6,2],[8,3],[15,2],[16,2]]`. Complete original replay: both are all aliases of one normalized key, tag/group SHA-256 `bd3bd12b5ab4ea010d1ec54b7d4eb7d9d9683e36ddb16f0e402a4a740bef70e5` / `fd3ff2bb95ba27c08b6d0eba00e1eedb21cfdca3d2963a4f029d15512cc2e38b`. The active width-five P and F sets have zero overlap, including exact raw and normalized comparison with the 622/702/834 cohorts. The historical width-five hybrid is not active F. This is one U-to-P key with two aliases, not two keys. It does not transfer any score to the different C55 prefix.
