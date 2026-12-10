# Native #108 references 2–4: one paper proof beyond the canonical gates

Original shared core p=(0,0,1,1,2,5,13,15) in the pinned two-chain member. References 01235746, 01237456, 01237546, each mode 0, share the literal one-edge bank [[13,1]], paying 4<7. We prove the strict stronger score S=3N(4<7)−N>0 for any completion in D9 with this true induced eight-point lower ideal. It does not need exhaustion of the pivot neighborhood, an extra canonical cutoff, or a fixed ambient width. This replaces these three refs only.

Fix a complete genuine exterior order. Delete chain 1<4 and hold the other labels in their true relative order. Let a,b count the actual gaps before the first held successor of 1,4 respectively (or all gaps absent successor); let u be the one-based held rank of 7. In every held word the actual pairs of insertion gaps are exactly 0≤i<a and i≤j<b, with one legal order 1,4 when tied. We have 4≤u, because 0,2,3 precede 7; a≤u because 1<7; a≤b by transitivity. Within the core, 4 is incomparable with six marks, leaving at most three exterior incomparable labels. Hence b≤6+3+1=10. If b≤u, every lift pays. If b>u,
\[
N=ab-\binom a2,\quad N(4<7)=au-\binom a2,\quad
S=a(3u-b-a+1).
\]
Since 1 has no predecessors, a≥1. The only negative parameters are a=u=4,b=10, with S=−4.

## Pairing the two real prefix types

In a negative held word, 7 is fourth, with earlier labels 0 and the two genuine heads 2,3 in either order: the prefix is 0237 or 0327 with no intervening exterior. Both 5 and6 are late relative to 7, but must occur before the first exterior successor of 4, because b=10 is saturated. Delete 5,6 and hold the resulting tape; distinguish the two stated prefixes. In one such tape let p,q≤4 be the available late gaps for 5,6 after 7 and before the real 4 cutoff, each obeying its own true deadline. The bad placements number ≤pq+min(p,q), allowing two genuine relative orders in any equal late gap. If there is no bad restoration in a given tape, the lower estimates below can simply retain zero bad cost.

For each late gap of 5 place 6 immediately before 7; for each late gap of 6 place 5 immediately before 7. Both choices are true: all required core predecessors lie to the left, and no exterior point lies in the prefix. These p+q distinct paid tapes have a=u=5, b=10 and score +5. Put both immediately before 7 in either of their two orders; these tapes have a=u=6,b=10 and score +18 each. For a paired skeleton that contains a bad restoration, saturating the true 4 cutoff still gives b=10 for all these placements. If the other prefix has no bad restoration, no bound is required of its absent debt; the extra early placements remain legal and can still be used. In each prefix the baseline result is at worst
\[
36+5(p+q)-4(pq+\min(p,q))\ge -4
\]
when there is bad debt, since pq≤2(p+q) and both p,q≤4.

The genuine two prefixes 0237 and 0327 can be paired by exchanging the actual 2,3, keeping the exterior tape. In the 0237 prefix there is a further tape: put 5 after 2 but before 3, and 6 immediately before 7. It is not among the immediately-before-7 donors and has score +18. Thus the pair has net at least +10 whenever there was debt. Deleting 5 and6 identifies its unique payment pool; all other tapes are nonnegative. If no bad tape exists, the actual all-early held order 0,2,3,5,6,7 followed by the exterior has a=u=6 and positive score, ensuring strictness.

Independent genuine nonterminal fixture: append full old ancestor masks (19,19,37) to the core. Width is exactly 5, max incomparability degree is 7, total true extensions 19840 and paid extensions 17522, so S=32726. The exterior mask 37 misses 4, so this check does not accidentally use a terminal assumption. It establishes ambient width-five structural scope, not a strict-majority/no-balance reach claim.

True near-tight debt control: append full ancestor masks (143,143,911) instead. Independent counts give width 5, max incomparability degree 9, N=4770, N(4<7)=1610 and S=60. The retained tape 02375689(10) has the actual parameters a=u=4,b=10 and score −4. The negative conditional tape therefore occurs in D9; the paired repayment is not just a fix for a formal gap set.
