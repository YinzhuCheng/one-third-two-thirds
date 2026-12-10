# Native #498 r1: h3=0,h4=h5=2,h6=1 proof by true root and top slots

Fixed exterior, native mode-0 #498 r1 original paid 21×3,43,54×2,65×3,76×2,87×2. Keep h7,h8 genuinely variable within their source upper cutoff5. Because h4=h5=2 and 4<7,5<8, both true h7,h8≥2. Since 6 requires 0,1,2 and h6=1, the actual h1,h2≤1. No pivot exhaustion assumed. This note proves the narrow h6=1 slice, not h6≥2. The core and scoring are pinned in the [preceding native room](./D9_W4_NATIVE_498_R1_BOTH_ROOT_CUTOFFS_ONE_PAPER_2026-12-10.md). Actual h0=0 follows from 0<3 and h3=0.

## Real groups with both roots late

Fix the genuine exterior gap k of top7 and l of top8. Let q=h7,p=h8; every 1≤k≤q,1≤l≤p is attainable in this family (for example both roots in gap1 are available) and no larger is included. Roots 4,5 occupy actual gaps a=1..min(2,k), b=1..min(2,l). For each actual root pair, retain only the legal named shuffles of 4<7 and5<8 whose gap sequence is weakly increasing. Equal gaps still contribute actual distinct orders. This is one signed group, including all actual root pairs 11,12,21,22 compatible with those top slots. Each root pair belongs to precisely one group (k,l), so no 21 donor is shared across differing 22 top skeletons.

For each of these six possible named roof orders start the insertion spine just after the three base labels in gap0, omitting 3 and6 temporarily. At h6=1, N=2+number of roofs in gap1 is the actual number of permissible 6 holes. L5,L7 are min(N,1+g5+#roofs before5), and respectively min(N,1+g7+#roofs before7). Set Q=6([5<4]+[8<7])−7, K=QN+9L5−6L7, P=Q+3. Since root4 actually is late, 43 is zero everywhere in this family. Given latest base in gap0, score is exactly 8K+27N+3P+9 by the genuine two-mark insertion law. For latest base in gap1 the number A of actual base/3 arrangements and number B where 21 is paid are (0,0),(2,2),(3,0),(7,3) for (h1,h2)=(0,0),(1,0),(0,1),(1,1), respectively. They contribute A(K−P)+9B(N−1). This keeps the same actual base cutoffs and count for every roof group.

Here are the direct signed aggregates (sum K,sum N,sum P, number W of true roof orders), and the lower bound of
 8 sum K+27 sum N+3 sum P+9W+A(sum K−sum P)+9B(sum N−W)
on the four genuine base possibilities. These are the nine structural cases of relative top slots 1,2,≥3; beyond gap2 only relative order matters because the clipped rank formulas freeze. They can be checked by reading the six named shuffles 4758,4578,4587,5478,5487,5847 and testing their root pairs as above, not by scanning h7,h8 or enumerating cutoff profiles.

```text
top slots                  (sum K, sum N, sum P, W)              lower
(1,1)                      (−48,36,12,6)                         498
k=1<l                      (−70,19,−10,4)                       −221
l=1<k                      (32,19,26,4)                          883
k=l=2                      (11,46,32,16)                        1507
k=l≥3                      (0,36,24,12)                         1080
k=2<l                      (−74,23,−14,8)                       −121
3≤k<l                      (−54,18,−6,6)                         −54
l=2<k                      (85,23,46,8)                         1511
3≤l<k                      (54,18,30,6)                         1062
```

Thus just the actual l=1 groups pay ≥498+883(q−1). The only possible remaining debt is
 221(p−1)+121(p−2)+54 sum_{k=3}^q (p−k)_+ .
For q=2 and p≤5 the worst balance is 498+883−4·221−3·121=134. Every additional actual k≥3 supplies another 883 in its l=1 group, but permits at most two extra debts of 54 each, because p≤5 and l must strictly exceed k≥3 (l=4,5 are the two when k=3). Therefore all physically late-root groups are strictly positive together (≥134). It is not claimed that their individually sometimes negative topped groups or 21/22 subgroups are positive.

## Why the earlier-root parts use disjoint suppliers

The sector with actual root5 in gap0 is exactly the [previously proved root5-early h6=1 packet](./D9_W4_NATIVE_498_R1_TRUE_ROOT5_EARLY_PAPER_2026-12-10.md) when restricted to that physical slot; its own signed accounting leaves ≥78. The positive sector in which 4,5,8 are all in gap0 and only7 is late was never used by that accounting. This is convenient for the still uncharged sector actual root4 early and actual root5 late (only gaps1 or2 allowed in the present instance).
- If 4 and7 are physically early and 5,8 late, their positive actual skeleton estimate is the [local t2 early47 formula in the h7=0 proof](./D9_W4_NATIVE_498_R1_H7_ZERO_PAPER_2026-12-10.md); no global zero for h7 is needed to reuse a skeleton term.
- Otherwise only4 is physically early. The three late roof orders are 4758,4578,4587. Fix actual gap k for7. Put N=3+#late roofs in gap1, take L5,L7 as the clipped actual rank holes. Their signed score is (11Q+45)N+99L5−66L7+6Q+45. Order4587 has Q=−1 and is positive; order4758 has no debt here (check k≤g5: if g5=1,k=1, the possible unmarked values are nonnegative; if g5=2, L5=N and score≥N+3). For order4578 with k=1, 5 must be in gap1; the sole actual gap8=1 costs at most156, each of the up to four later gap8 positions costs at most124, total652. For k≥2, debt can arise only if 5 is in gap1, and each actual gap8≥k costs at most92; worst is 368. If 5 is in gap2, N=3 and L5=L7=N, giving +6. These sums retain actual same-gap order and use no promise about h3 beyond the fixed tape condition.
- For each actual k∈[1,q], the unused true supplier with 4,5,8 early, only7 at actual k, has the [earlier exact joint balance](./D9_W4_NATIVE_498_R1_TRUE_ROOT4_EARLY_PAPER_2026-12-10.md) 369N0−306L70+774, where N0=5+[k=1], L70=min(N0,4+k)=5. This gives 1458 when k=1 and 1089 otherwise, each exceeds its new local charge. Every donor is specific to its one k and has all its own words netted before payment. Such source words move named 5 and8 to gap0 (both after base, 5<8 maintained) and retain the true gap of7 and the exterior. The pool is disjoint from both-roots-late and from the earlier root5 proof's already charged funds.

Thus h6=1 is closed on the whole requested h4=h5=2 narrowing, with strict margin ≥134 already on the both-late group plus nonnegative remaining physical root sectors. No broader h6≥2 claim derived from this result. The independent arithmetic replay of the nine fixed aggregate shapes checks the formulas without becoming a proof-bearing cutoff test.
