# Six actual late-v gates in the native #74 configuration

## Scope and statement

Let P be a finite poset of maximum incomparability degree at most nine. It contains a labelled lower ideal (a,b,u,v,w,x,y,z) whose strict predecessor masks within the ideal are (0,0,1,1,1,7,15,111), with bits in that order. Assume a precedes every element outside this ideal. Put K=P minus the strict upper set of w. Require that K consist of the eight labelled elements and **exactly two additional elements**, t,s. This does not limit the number of genuine successors of w.

Assume x<t, s incomparable with x, and t,s both incomparable with y. The latter relations and the marked ideal imply that t,s are also incomparable with z. The element t therefore succeeds b,u via x; it may or may not succeed v. Among b,u,v the exact predecessor set of s is {b}, {u}, or {b,u}. In particular s does not succeed v. We impose no other restriction on genuine successors of w. We do not assume t,s incomparable: t<s is impossible by x<t and s incomparable with x, but s<t may hold if allowed by their true incidences.

For a uniformly random genuine linear extension, the following fixed directed inequality holds throughout these six subfamilies:
```text
Pr(u<b) + 2Pr(v<u) + 3Pr(w<v) + 2Pr(x<w) + 2Pr(y<x) ≥ 10/3.
```
The signed raw at any collection of N extensions is
```text
3(H_ub + 2H_vu + 3H_wv + 2H_xw + 2H_yx) − 10N,
```
where H_{ij} is the number with i<j. Collections are added with their original cardinalities, not with equalized conditional weights. No claim is made for all of #74, for two arbitrary added elements, or for any source numerator or denominator.

## Genuine outside order and the finite obligation

Fix the order of t,s and all genuine w-successors (delete x,y,z before fixing this order). Let R be the first w-successor on the resulting tape. If there is none, append a universally greatest label, giving one new final slot and exactly one lifted word for every original word. No move below exchanges t,s or changes which genuine successor is first.

When neither extra precedes R, the original no-earlier-extra payments act by swapping adjacent early x,y only when both precede R, and by inserting y or z earlier while retaining the rest of the exterior tape. In particular they preserve x<t. When just s precedes R the appropriate one-extra payment is the actual b-only, u-only, or both-supported v-missing slot calculation, respectively. A genuine later t may stop v, but is fixed throughout. The baseline x slots before s, between s,R and immediately after R are still before t; later x slots that lie beyond t are whole independent signed groups, not removed donors. Thus no matching in those parts depends on an artificial R uniqueness or on a fictitious first stopper. These interfaces are inherited from the [local one-extra slot proofs](https://github.com/YinzhuCheng/one-third-two-thirds/blob/634248c82694a643a385a04860e0ea17fa052e62/research/d9/D9_NATIVE_74_ALL_ELIGIBLE_SINGLE_ADDITIONS_W494.md); the finite two-extra table below is an additional load-bearing calculation.

When just t precedes R, x is forced before it, with b,u truly initial. If t starts v, the first pre-R extra already stops v and the z-prefix lower score through gap 8 is +478; otherwise clip v to the earlier of y and R for an initial +1405, and restore each genuine later slot at +37. For actual t,s,R, x is again in the initial outsider gap only. If t starts v the corresponding prefix lower score is +528; otherwise all genuine clipped y-prefixes already sign and each real restored v gap adds +55.

The only two-column calculation is the **actual s,t,R** order, where x may fall before s (column L) or between s,t (column S), but never after t. Let h count the outsiders before z. In ranks of the complete exterior, the b cap is the earliest of x,y and s if s succeeds b, and the u cap is analogous. v stops at the earlier of y,t if t succeeds v. Otherwise clip v at the earlier of y,R and later restore only its genuine additional gaps. w stops at R and a precedes the initial exterior. Fill actual positions with the five marked points, requiring a before u,v,w and using exactly the five directed hits above.

Here is the finite check at h=0,1,2,3 and the extra raw d per subsequent h. It is a small, **load-bearing** arithmetic table, not an assertion of a sign without a finite calculation. For an independent replay at any initial h, hold the formal outside order s,t,R and a tail if needed; insert z in its indicated gap, x in L or S preceding z, and y in each true earlier-than-z gap, breaking same-gap orders literally. Traverse remaining marked letters in the slots up to the specified caps. Count one word for each complete permitted insertion, then subtract ten and credit the listed hit weights multiplied by three. Past h3 an added y is beyond x,s,t,R; the cap ranks and score events are already fixed, which gives d.

| t succeeds v | actual support of s | lower raw at h=0,1,2,3 | tail d | prefix through h=8 |
|---|---|---|---:|---:|
| yes | b only | 278, 943, 664, 353 | −199 | 1018 |
| yes | u only | 278, 894, 674, 412 | −154 | 2008 |
| yes | b,u | 278, 714, 494, 262 | −152 | 778 |
| no | b only | 278, 943, 691, 464 | −141 | 2581 |
| no | u only | 278, 894, 733, 566 | −78 | 4131 |
| no | b,u | 278, 714, 532, 371 | −99 | 2265 |

In the v-missing clipped rows a genuine late y in L gives **+21**; the table already discounts every such +21 beginning at h3. A true later y deadline could remove positive terms, so simple monotonicity under deletion would be incorrect. Once these terms are discounted, any true cutoff at R or later only removes nonpositive late entries. Neither t nor s starts y. The true eligible z gaps form an initial interval 0,…,H: no outsider precedes the visible ideal by force, and x,y can be placed before all outsiders. Moreover H≤8 by degree, because z is incomparable with w and every outsider before z. The listed prefix at H=8 is S0+S1+S2+6S3+15d. After h3 the marginal score decreases affinely, hence positive early cumulative endpoints and the positive H8 values prove all the true prefixes.

In the v-missing case restore actual v slots after R only if permitted before y and the first genuine v-successor. When both extras precede R, a restored slot adds exactly +55 in L. In S its initial-b/u part is +37; a true late u (s is b-only) contributes +13, a true late b (s is u-only) contributes +24, and if s starts both there is neither late subgroup. Consequently the three exact S gains are **+50,+61,+37**. The arithmetic differs because the actual score counts u<b in one direction and actual sharing of the w-gap in different ways; these are not interchangeable exact increments. In all three cases adding actual slots is nonnegative. Words with x after t are never supplied as donors.

## Two width-four degree-nine controls

Use labels (a,b,u,v,w,x,y,z,t,s,R,U1,U2,U3,U4); each mask records its full genuine strict predecessor set in this order. In both examples the original marked antichain is {b,u,v,w}; a four-chain cover confirms width four.

1. **A genuine fixed-z debt.** Masks (0,0,1,1,1,7,15,111,47,3,831,1855,3903,7999,16191), chain cover (a,u,x,t,R,U1,U2,U3,U4), (b,s), (v,y,z), (w). On the actual s,t,R tape, allowing both true x positions and every y position but fixing z last gives raw −443. The actual z-gap raws are (278,943,664,353,154,−45,−244,−443), total +1660 in this tape. The reverse genuine t,s,R tape contributes +659 and the whole poset +2319. Thus the true z-prefix layer is necessary; fixed terminal z alone need not sign.
2. **Actual delayed-v restoration.** Masks (0,0,1,1,1,7,15,111,39,5,823,1855,3903,7999,16191), chain cover (a,u,s), (b,x,t,R,U1,U2,U3,U4), (v,y,z), (w). Here R misses v and U1 starts it. The actual complete exterior s,x,t,R,U1,U2,U3,U4,y,z has (N,Hub,Hvu,Hwv,Hxw,Hyx)=(179,96,34,101,62,0), raw−17. Clipping only v<R in that same exterior gives (156,84,34,78,54,0), raw−78. Genuine restoration adds +61, not an assumed common correction. Whole original raw +8785.

In both examples the degree bound is directly checked by comparing the closed masks, and the signed total is reproduced by labelled ideal recursion on the original poset. The six exact support restrictions above were independently checked. This proof is a branch-specific reduction with finitely many early slot counts; it is not a proof of unrestricted #74.
