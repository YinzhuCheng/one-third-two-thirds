# Native §4.2 #353 last reference and local closeout

Original true core masks (0,0,1,1,2,7,15,15,111). Native r6 is 012345678 mode1 [[3,2],[6,1]], so actual reversed paid directions are 32 twice and 43 once, with raw \(S=3(2N_{32}+N_{43}-N)\). The pinned two-chain proof defines \(K=P\setminus U(4)\), with U the strict upper set; the actual mode1 stop is canonical Q=K. It implies all exterior letters are above 4 in every exterior tape, hence h4=0. Conversely the required original **all-tape** condition is not one isolated h4=0 tape. The verifier checks the terminal rows only with cap4=0 and expands children if Q⊊K. No new routing rule is asserted here.

## True terminal paper proof

Fix the real exterior tape. If 3 is late, 43 always pays since 4 is early. If 3 is early and 2 late, 32 pays. These pieces cannot be negative. If both 2,3 are early and 5 late, swapping actual early 2 and3 is legal: they share predecessors and all their other actual constrained core successors remain later (the asymmetric 5 is late). This gives exactly half to 32, with N43 nonnegative.

The remaining early ideal contains all of 0,…,5. Let T be its extra subset of {6,7,8}, with 8 requiring 6. Hold the real late order. Delete actual 4 and write the 0,1,2,3 skeleton C. It has 8 orders with rank1 sum20, the paid32 subgroup has 4 orders with rank1 sum10, and the 3 orders ending at3 have rank1 sum6. Label5 lies either in the ordinary tail (ordered with T, count α) or before the terminal3 in the special C-ending3 prefix (tail T count β). Insert actual 4 after actual1. The total possible insertions before actual3 sum to 9 in either skeleton class: in the ordinary case this is Σ(rank3−rank1)_+ over the 8 orders, and in the special case rank3=5. If t=|T|, ordinary N contribution is (28+8t)α, paid32 is (14+4t)α, and special N is (12+3t)β, with paid32 zero. Thus
\[
S/3=9\alpha-3\beta(t+1).
\]
If 8 is absent, \(\alpha=(t+1)\beta\). For T={6,8}, (\alpha,\beta)=(2,1), and for T={6,7,8} they are (8,3). In particular all actual early ideals are nonnegative and the entirely early class contributes 108. That class is present on every actual exterior tape because the core is an ideal. This proves raw S≥108 by paper insertion, and it is sharp on the bare core. Independent count: (N,N32,N43)=(479,208,99).

## Stronger score fact, separate from mode1

For the same comparison bank one can also keep the independently known real canonical gate h4>0⇒(h7=0 or h5=h6=0), with P=h4≤2. The score has a paper bound 54 on that enlarged canonical domain, without altering the native mode1 rule. On each actual exterior tape:
- If h7=0 and 5 is late, the early 2/3 swap makes 32 contribute N to the weighted pair term, so the remaining score is nonnegative. When 5 is early, use fixed gaps z=g8 and u=g6≤z. At z=u=0 the account is 108−27P. At z>0,u=0, the early4 score +108 pays late4 cost at most \(18(P+[z\le P])\). At u>0 the early4 score +36 pays at most \(9(P+[u\le P]+[z\le P])\). If u=z there are exactly three actual internal placements of 4 around 6<8, not a fictitious order of 8 before 6.
- If h5=h6=0, use u=g7,z=g8 and preserve both actual orders of distinct names that share the late slot. At u=z=0 use 108−27P. At u=0<z the above +108 bank pays at most \(18(P+[z\le P])\). At u>0,z=0 the bank +27 pays \(9(P+[u\le P])\); at u,z>0 distinct the bank +36 pays \(9(P+[u\le P]+[z\le P])\); if u=z>0 the bank +72 pays \(9(2P+4[u\le P])\), with the true triple factorial tracked. All other fixed slot accounts are nonnegative.

The early rank sums above and the early mass/count triples (300,132,72),(87,36,27),(106,44,27) for the actual reduced early ideals produce these banks, retaining late-word mass. Independent cutoff replay over 6216 cap4=0 and 430 actual-gate cap4>0 signatures obtained exactly 108 and54. This replay is not the paper proof dependency.

Controls by independent true ideal-DP: append full masks (495,1007), actual width4 Δ9, to get (N,N32,N43)=(625,272,99), S=54 (a nonterminal score statement). Removing the canonical gate genuinely matters for this stronger result: masks (47,623) produce true width4 Δ9 and (3939,1632,657), S=−54; the first exterior in K has mask47 below111 and so it is not a native canonical instance. Finally append two incomparable exteriors with masks (23,367) to see directly that h4=0 on one actual tape does not imply Q=K: the first exterior can succeed4 while the exterior above8 still misses4. The two full scores sum to1080.

All six fixed native rows at #353 have now been separately audited; this is local closure only.
