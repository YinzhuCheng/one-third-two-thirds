# Width 4, native §5.1 #498 r1: true h8=0 and the full h3>0 gate

Keep p=(0,0,1,1,7,7,7,23,39), actual pivot3, literal 012345678, mode0, and original paid permutations 21×3, 43, 54×2, 65×3, 76×2, 87×2. Score is three times paid weight minus 13 per full order. Each h_i is the available true exterior cutoff in the fixed actual exterior word, not a branch exhaustion claim. Original binding and width gate are in [h6=0](./D9_W4_NATIVE_498_R1_H6_ZERO_PAPER_2026-12-10.md); the genuine two-insertion score is also derived in [h7=0](./D9_W4_NATIVE_498_R1_H7_ZERO_PAPER_2026-12-10.md).

## Fix a real late skeleton; vary only the early roof shuffle

The true chain 5<8 makes both 5 and 8 early when h8=0. Fix the actual exterior order and the late roof marks with their slots and order; retain every legal early shuffle of the order ideal in the two chains 4<7 and 5<8. From just after the last of 0,1,2, temporarily omit 3 and 6. Let N,M be the real hole counts for 6,3 on this single spine; both are initial segments. L_i counts holes usable for 6 before the real roof i. Set Q=6([5<4]+[8<7])−7 and K=QN+9L5−6L7.

The five legal before-base placements of 3 have two hits of 21 and give 5K+18N. In actual later hole j≤M, reinserting 3 opens one extra hole for 6 exactly when j≤N. Write N′,L5′,L7′ and K′ for true counts after this insertion. The three legal base orders give 3K′+9N′+9[4 precedes 3]N′. This handles both real orders when 3 and 6 start in the same hole. The last term is always nonnegative.

* Two early roofs: only 5 and 8; the order is 5847. Here Q=5 and L5≥1, L7≤N, so K≥−N+9 and K′≥−N′+9. The early-bank subtotal is at least 13N+45; every later bank is at least 6N′+27.
* Three early roofs: 4587, 5487, 5847, with only 7 late. The sum of Q is 9, the sum of L5 is 4, and the sum of L7 is at most 3N. Both N and each actual post-insertion N′ are identical across the three shuffles of the same skeleton. Thus the early-bank subtotal is at least 9N+180. In each later bank the sum of K′ is at least −9N′+36; the real 21 terms cancel the −27N′ after multiplying by 3, leaving at least 108.
* Four early roofs: use the exact six-shuffle expression 90MN−12N−90M+90min(M,N)−330. It is increasing in both variables on M,N≥5 and is at least 1,860.

This proves every true h8=0 skeleton with the original score, including h3=0. There is no transfer between exterior words. For h3>0, the exact width-four gate gives min(h6,h7,h8)=0, so the three proved branches cover all such #498 r1 instances. The h3=0 complement with h6,h7,h8 all positive, and other original references, are not covered here.

## Independent genuine fixture

Adjoin just one exterior point with predecessor mask 295 (marks 0,1,2,5,8), and no other relations. Its true width is 4: chains (0,2,5,8,E), (1,4,7), (3), (6) cover, and the four roof maxima 3,6,7,8 already form an antichain in the core. The ten points automatically meet D9. Exact labeled order enumeration reproduces both the hole formula and the scores: with 2, 3, 4 early roofs, respectively (N_orders, S)=(156,846), (468,2214), (936,2838). This fixture checks the formula; it is not a proof-bearing scan.
