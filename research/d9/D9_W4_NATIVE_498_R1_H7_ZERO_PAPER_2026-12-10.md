# Native width4 §5.1 #498 r1: real late-6 proof on h7=0

## Scope and notation

Fixed source score, same native p=(0,0,1,1,7,7,7,23,39), pivot3, literal r1=012345678 mode0 [[1,3],[4,1],[6,2],[9,3],[12,2],[16,2]], actual paid 21×3,43,54×2,65×3,76×2,87×2. True cutoff h_i is the number of exterior labels strictly before the first actual successor of mark i, or the size of the exterior word if there is none. The general native binding, width gate, and prior h6=0 proof are in [the original gate and h6=0 proof](./D9_W4_NATIVE_498_R1_H6_ZERO_PAPER_2026-12-10.md). Nothing about pivot exhaustion is inferred from the condition on 7.

Here take h7=0 and h6>0, initially h3>0. The actual chain 4<7 forces both marks 4 and7 into the exterior gap0, as well as their whole base 0,1,2. Fix one true exterior order and hold a named roof late suffix with its actual exterior positions, retaining all legal shuffles of the named early roof order ideal. The two original chains are 4<7 and 5<8. For any one allowed roof shuffle, start the real spine immediately following the latest of the three base marks. The spine lists the four named roofs and all subsequent exterior points in their actual order; omit 3 and 6 only as temporary insertion marks. Count the first eligible position as hole number 1. Let N be the number of usable holes for actual label6 up to its own exterior cutoff. Let M be the number for actual label3 after the latest base and up to its own exterior cutoff. These are initial segments of the same named spine because both marks have no further lower restriction once all base is present. If t early roofs occur, N=t+1+h6+#late roofs in gaps 1 through h6; M=t+1+h3+#late roofs in gaps 1 through h3. Counting both equirank roof-adjacent positions is essential. When the two marks share an original hole, both are possible in either order, recovered by reinserting 3 then6. Both counts are ≤9 on the boxes used here (N≤t+1+h6+4−t=5+h6≤9, and M similarly bounded). Write ell=min(N,M).

Let L4 be the number of untrimmed spine holes strictly before actual roof4, measured by its named position (since 4 is early it is within both M,N). Let L5,L7 be the numbers of holes among the first N strictly before roofs5,7 respectively. Q=6([5<4]+[8<7])−7; K0=QN+9L5−6L7 retains both real terms through 6 without maximizing them independently.

## Exact same tape formula

The five possibilities for v=3 before latest012 have two instances where 21 pays. They contribute 5K0+18N. For v after the base, choose one of its actual M holes j; 6 gains a legal extra hole precisely at j≤N, and gains one 65 or one subtractive 67 hole precisely at j≤L5 or j≤L7, respectively. The true three base orders have one 21 payment. Across the M positions of v, summed 43 contributions come from its positions after 4 (at most one extra 6 slot per shared hole). Therefore
 S=5K0+18N+3(MK0+Q ell+9 min(M,L5)−6 min(M,L7))
   +9(MN+ell)+9((M−L4)N+ell−L4).
No term is normalized, and no charge is shared between different actual exterior words or different named late roof spines.

## Three early roof ideals, h3>0

(1) Only 4,7 are early, so t=2, late5 before8, and the sole roof order is 4758. Put k≥1 for the real exterior gap of late mark5 and A=min(N,3+k). Then L4=1,L5=A,L7=2,Q=−7. Specifically N=3+h6+[k≤h6]+[g8≤h6]≤9, M≥4, ell≥4, A≥4. The exact subtotal is
 S=(45+27M)A+27min(ell,3+k)−(26+3M)N−36M−3ell−105.
Using A≥4, min(ell,3+k)≥4 and N,ell≤9 gives
 S≥(45+27M)4+108−(26+3M)9−36M−27−105
   =45M−78≥102.
It is a bound on one genuine two-late roof skeleton, not separate maxima for incoming and outgoing directions.

(2) The early roof set is 4,5,7; only 8 is late. The real shuffles are 4758,4578,5478. The sums of Q and K0 across these are −15 and −15N+6; L5,L7,L4 are all early and their sums are 6,8,4 respectively. Here M=4+h3+[g8≤h3]≥5, N=4+h6+[g8≤h6]≤9 and ell≥5. Summing the exact formula gives
 S=(9M−57)N+18M+9ell+12.
At M=5 this is at least −12·9+90+45+12=39. At M=6 it is at least −3·9+108+45+12=138. For M≥7 positivity is immediate. No borrowing from another late placement occurs.

(3) All four roofs are early; there are six genuine shuffles. Their sums Q,K0,L5,L7,L4 are −6, −6N−30, 10,20,10. Accordingly
 S=90MN−12N−90M+90ell−330.
For N,M≥5 the expression is increasing in each variable, because the bilinear increments in either variable are strictly positive and the minimum term is nondecreasing. Its value at N=M=5 is 1860. In the present case M,N≥6, so the actual bound is even larger. Combining disjoint named late skeletons gives immediate strict positivity (each own subtotal at least39).

## h3=0 boundary of this same h7=0 regime, if wanted independently

The same formula remains exact. It does not imply every skeleton positive, so do not apply the preceding M≥5 on t3.
- t2 gives M=ell=3, A≥4 and N≤9. The same inequality gives 126·4+81−35·9−108−9−105=48.
- t3 gives M=ell=4, each true fixed late8 placement contributes 120−21N and hence can owe as much as69. There are at most h8≤5 real positions of late8 when all other roofs are early (one available hole per exterior gap), so total possible debt ≤345.
- The one all-early skeleton has M=ell=5, N=5+h6≥6 and genuine total 438N−330≥2298. Place each source's 8 earlier into gap0, preserving its predecessor5. The entire fixed-exterior all-early net pays the aggregate at most345 only once, leaving ≥1953 without touching another exterior. Only up to five inverse late gaps are possible; this count is used for the aggregate bill, not to multiply the same donor.
The problematic t3 negative is physical: take four true exterior points in a chain each with the core predecessor mask159 (including pivot3 and mark7). Then h=(0,0,0,0,0,4,4,0,4); width4 via chain (0,2,4,7,E1,E2,E3,E4), together with (1,5,8),(3),(6), and D9 (mark6 has 5 core and 4 exterior incomparables). Each late8 placement actually gives N=9 and signed subtotal −69; the common all-early genuine bank is 3612. This verifies the negative layer and the exact available supplier, not a need for an assumed terminal shortcut.

Independent numeric check on the genuine h7=0 nonterminal single exterior mask151: h=(0,0,0,1,0,1,1,0,1). The t4, t3, t2 signed subtotals are 2838,156,333, adding to the actual pinned full count 3327. The two fixtures and the ordered-gap signed totals were independently reproduced. The true h7=0 argument itself gives all real cutoffs in this scoped case without checking their signs individually. The h8=0 true route and the complement have not been claimed here.
