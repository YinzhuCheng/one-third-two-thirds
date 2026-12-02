# D9 V245: shared terminal openings and a same-exterior rank sweep

Twelve previously strict but finite-replayed references now have analytic proofs of their original signed banks. Six have the terminal triple immediately after mark 5 (the mask-55 family); six have it immediately after mark 4 (the mask-23 family). The latter include four root banks with weights (2,3,3) and two with (1,2,2). The endpoint and middle labels come from each reference separately. The ledger is 2,293 whole analytic out of 3,469, with 1,173 other strict rows and three equality exceptions unchanged.

## Local identity

Fix one exterior order. For three incomparable labels x,y,z with a shared opening and remaining prefix lengths X,Y,Z, measure the two adjacent inversions by S=[y<x]+[z<y]. Their signed deviation from 1 is [z<y]−[x<y]. Exchanging x and z at the two occupied positions cancels all but the unmatched straddles. The total mass is the product of the sorted lengths, incrementing its second factor by one and third by two. If Z>X, the unmatched negative mass is
```
D = sum_{t=X}^{Z-1} sum_{j=0}^{min(X,Y)-1} (min(Y,t+1)-j).
```
The signs at tied exterior cuts use their actual internal order. If Z<=X the unmatched surplus is nonnegative instead. This is an identity on literal placements, not a comparison of independent cap samples.

## Globalizing within the chosen exterior

As the shared opening advances by r positions, all three caps shorten together. This gives an exact polynomial mass for each rank. Root placements are counted separately inside each rank, including roots sharing one cut. The early release gives signed credit which can cover a negative late root cohort. For mask 55, a lower bound for the initial cohort is 22T_0−42D_0. For each later release rank r, an aggregate lower bound is (10−2r)T_r−(33+24r)D_r. In the sorted adverse sector, D_r/T_r is nondecreasing, so the weakest stopping rank is either the initial rank or the full tail. The summed inequality is affine in the largest terminal cap; endpoint quadratics prove its strict sign. For mask 23 the rank-zero restoration has extra stocks when an arm itself uses the earliest cut. Retaining these local stocks gives strict pooled bounds for both root-weight banks. The proofs never exchange mass between different exterior orders.

For the native branch check it matters whether the first exterior letter is incomparable with the current pivot. Only in that case may it preempt a marked letter during the canonical phase. When it is already above the pivot, handle late openings by the rank sweep, not by an artificial canonical preemption.

A concrete stress test is the mask-55 ideal with one exterior letter whose marked predecessor mask is 13. In the legal fixed tape 0,E1,4,5,6,7,8, five of the ten root restorations have 2<3<4. Thus a uniform one-third bound on that intermediate event on individual tapes is false; the pooled proof does not need it.
