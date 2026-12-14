# C55 in width five: two separate original scores from one early-root exchange

Use the true nine-point downset with physical masks $(0,0,1,1,7,7,7,23,55)$, the original sole $b$-private condition and the complete canonical mode-0 $K_v$ prefix fixing the first four labels. On all the original width-five D9 continuations, the unnormalized original scores
$$
S_6=\delta(53)+3\delta(45)+3\delta(87),\qquad
S_7=\delta(53)+2\delta(45)+\delta(78)
$$
are each strictly positive per actual exterior word. The two conclusions are proved separately on one and the same true counting law, with no exchange of the top names between the two references.

## New case and proof

Let $h_i$ be the last actual gap for $i$ in the true exterior word. In the [old favorable and adverse calculations](D9_W4_NATIVE_499_SEVEN_REFERENCES_SHARED_KERNELS_2026-12-11.md#audited-paper-complement-for-r6r7-favorable-and-equal-roof-order), only the late-$3$ analysis needs the old antichain implication $\min(h_3,h_6,h_7,h_8)=0$. The gap-zero calculation uses $h_0=0$ from the sole-private-point condition, the actual incidences and the D9 caps. It applies unchanged when all four caps are positive.

If all four are positive, the first exterior letter lies in $K_v$ and has no exterior predecessor. Its complete predecessor set is within $01245$. A root-free candidate has mask at most 7 and preempts the displayed 23. A candidate with just one root has mask 23 or 39 and is available before the displayed 55, where it would yield a lexicographically smaller prefix. These are extendible true topological choices. The only remaining case has complete mask 55, forcing both 4 and 5 into exterior gap zero.

Fix any actual positive gap of 3 in this new case. Now $5\prec3$ holds. A word contributes
$$s_6=-4+9[4\prec5]+9[8\prec7],\qquad
s_7=-1+6[4\prec5]+3[7\prec8].$$
In words with $7$ after both roots, exchange 4 and 5 in their two positions. Both roots have equal complete predecessors and both remain before the first exterior letter, so all true exterior relations are respected. Label 8 must still wait for both, and label 7 for 4. This is an involution. The pair's simultaneous score in the first problem is $1+18[8\prec7]$; in the second it is $4+6[7\prec8]$. Every other word has $4\prec7\prec5$ and contributes at least 5 to each score. This keeps all genuine positions of 3 and 6 and all same-gap orders. No cutoff bound or ordering of the two top windows is needed for this last exchange.

Thus the old gap-zero and antichain-allowed late contributions, together with the new double-zero late contributions, partition the whole true word space.

## Two local corrections to the old density display

In the favorable r6 common-root density, take $z$ as the interval from the later root to the short roof end and $t$ as the root spacing. For $4\prec5$, the legal unsigned volume is $z(z+t+K)$, and the $8\prec7$ volume is $z^2/2+Kz$. The signed expression before the $3[5\prec3]$ bonus therefore has no $2Kt$. For $5\prec4$, the unsigned volume is $z(z+K)$ and the same event volume is $z^2/2+Kz$. Adding yields $4z^2+2zt+13Kz$. The lower bound in that case already discards the $K$ terms, so is unchanged.

In the late-3 adverse r7 display with both roots in the short region, the roof-7 interval is again the longer one. The sum of the two actual unsigned volumes is $2z^2+zt+2Kz$, so the late bonus adds no $3Kt$. The resulting signed density $7z^2+8zt+4Kz$ remains nonnegative as required there. The far-root charge and other moment contributions used in the proof are unaffected.

## Frozen source and active status

Phase 0/mode 0, cid500 (#499 zero-based). r6 literal 012354678, colex `[[5,1],[6,3],[15,3]]`; r7 literal 012354687, colex `[[5,1],[6,2],[15,1]]`. The reference-relative masks differ, ending respectively in $(39,55)$ and $(55,39)$. Complete replay gives two distinct singleton keys, both active F in the 702 whole-box cohort, with zero prior P overlap, no exact 834/622 overlap, and both distinct from C55/r1 and C77. Exact tag/group SHA-256 for r6: `9e1c1271c09c6db06799a74af2ae1037c35c6d6f50d7cd93152a9211760a5980` / `a09aafd268bb51725c51cee8153b9c28700a0c839f9813b221f93c9c783583ea`; r7: `25f5867428e60aafc00c24dcded810f50e06bc771ab19f35232e54ae37852c59` / `93e2966c406bd0e3478ef193537e4a55360b44dc37a409c4b1205be5078e6118`. Joint digests `fcad62d6d66a2b0b3bcbfa9a1dbe68b8de738e0f7c674f6e0dc6d77b8b0c414f` / `9f1950ff51c3d52f38636ed1bb7b929445513d8962052d73d12b6dffef5d7690`.
